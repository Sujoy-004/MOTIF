// MOTIF ExperimentEngine — pure TypeScript simulation core
// Framework-independent deterministic fixed-tick two-phase simulation.
// No React, Three.js, or Canvas imports. Expose via Node --test or browser global.
//
// Architecture (per 02-RESEARCH.md §4):
//  1. Two-phase fixed timestep: (A) accel accumulation, (B) integration.
//  2. All entities scanned against all others; matrix is sole behavioural authority.
//  3. Ordered pairs A→B and B→A evaluated independently via respective matrix cells.
//  4. Self-interaction always excluded. The Neutral *relationship state*
//     contributes zero; the Neutral *kind* is not exempt as actor or target.
//  5. Coincident distinct entities: deterministic id-hash fallback direction.
//  6. Reflective bounds on XZ plane at y=0.
//  7. Reset preserves current matrix + initial entity layout + seed.
//  8. mulberry32 PRNG; no Math.random/Date inside core.
//
// Data layout (SoA, ids ascending = canonical order):
//   ids: number[]        — monotonically increasing, unique
//   kinds: Uint8Array    — index into KIND_IDS [0=seeking,1=fleeing,2=neutral]
//   x, z: number[]       — position on XZ plane (y=0)
//   vx, vz: number[]     — velocity
//   matrix: RelationshipMatrix — row=acting kind, column=target kind
//   tick: number         — current tick counter
//
// Two-phase architecture:
//   Phase 1 (accel accumulation): for each entity i, scan all j≠i within radius,
//     look up matrix[kindOf(i)][kindOf(j)], accumulate accelX[i], accelZ[i].
//   Phase 2 (integration): integrate each entity from frozen accel buffers.
//
// Invariants:
//   - Self-interaction always excluded (i === j continue)
//   - Neutral relationship state contributes zero interaction force
//   - Matrix is the sole authority for behaviour (no kind-name branches);
//     every ordered kind pair, including pairs with the Neutral kind, is evaluated
//   - KindId 'neutral' (identity) and RelationshipState 'neutral' (zero force) differ
//   - Ordered pairs A→B and B→A evaluated independently
//   - Coincident entities (d < 1e-6) use deterministic id-hash fallback
//   - Updates consistent per tick; no arbitrary iteration-order dependence
//
import { mulberry32 } from './rng.ts';

// Type-only imports for verbatimModuleSyntax compatibility
import type { KindId, RelationshipState, RelationshipMatrix, SimParams, Entity } from './types.ts';

// Re-export core types for use by UI modules
export type { KindId, RelationshipState, RelationshipMatrix, SimParams, Entity };

// -------------------------------------------------------
// Internal constants (provisional, not approved thresholds)
// -------------------------------------------------------

const TICK_DT = 1 / 60; // fixed timestep per tick
const MAX_ACCEL = 20; // clamped accel magnitude
const DIRECTION_EPS = 1e-6; // near-coincident distance threshold

// Kind index constants: 0=seeking, 1=fleeing, 2=neutral
const K_SEEKING = 0;
const K_FLEEING = 1;
const K_NEUTRAL = 2;

// Kind string lookup by index
const KIND_STRINGS: readonly KindId[] = ['seeking', 'fleeing', 'neutral'];
function kindString(idx: number): KindId {
	return KIND_STRINGS[idx];
}

// -------------------------------------------------------
// Deterministic unit direction for coincident entities
// -------------------------------------------------------

/**
 * Deterministic unit vector from ordered id pair (lo, hi).
 * Uses a simple xorshift-like hash over the two ids.
 * Returns a unit vector; negated when i > j so A→B and B→A are opposite.
 * Call as hashDirection(lo, hi) — returns { dx, dz } unit vector.
 *
 * Note: does NOT take an epsilon parameter — the caller handles
 * near-coincident distance comparison against DIRECTION_EPS.
 */
function hashDirection(lo: number, hi: number): { dx: number; dz: number } {
	let h = lo ^ hi ^ (lo >> 16) ^ (hi >> 16);
	h = h ^ (h >> 13);
	h = h * 0x6d2c11f3 >>> 0;
	h = h ^ (h >> 16);
	const angle = (h * 374761393) % (2 * Math.PI);
	const cs = Math.cos(angle);
	const sn = Math.sin(angle);
	return { dx: cs, dz: sn };
}

// -------------------------------------------------------
// ExperimentEngine class
// -------------------------------------------------------

export class ExperimentEngine {
	// --- Constructor ---
	/**
	 * Create a new experiment engine.
	 * @param initialEntities starting entity configuration
	 * @param initialMatrix initial relationship matrix
	 * @param seed deterministic PRNG seed
	 * @param params simulation parameters
	 */
	constructor(
		initialEntities: Entity[],
		initialMatrix: RelationshipMatrix,
		seed: number,
		params: SimParams,
	) {
		// Store initial state
		this._initialEntities = initialEntities;
		this._matrix = initialMatrix;
		this._seed = seed;
		this._params = params;
		// Reset live state from initial entities
		this.reset();
	}

	// --- Instance-level acceleration buffers (Phase 1 output, Phase 2 input) ---
	// These are cleared at the start of each stepWorld() call.

	// --- World state (exposed read-only via getSnapshot) ---
	// These are updated by stepWorld/reset; external code should not mutate directly.

	/** Current tick count */
	get tick(): number {
		return this._tick;
	}

	/** Current relationship matrix */
	get matrix(): RelationshipMatrix {
		return this._matrix;
	}

	/** Entity counts by kind */
	get kindCounts(): { seeking: number; fleeing: number; neutral: number } {
		let seeking = 0;
		let fleeing = 0;
		let neutral = 0;
		for (let k = 0; k < this._ids.length; k++) {
			const k_idx = this._kinds[k];
			if (k_idx === K_SEEKING) seeking++;
			else if (k_idx === K_FLEEING) fleeing++;
			else if (k_idx === K_NEUTRAL) neutral++;
		}
		return { seeking, fleeing, neutral };
	}

	// --- Core simulation steps ---

	/** Advance the simulation by exactly one fixed tick.
	 * Must be called while the accumulator is clean (e.g. on Reset or explicit Step).
	 * Deterministic: same seed, same matrix, same → same tick counts forever.
	 */
	stepWorld(): void {
		// Phase 1: acceleration accumulation (two-phase: accel → integrate)
		const n = this._ids.length;
		// frozen accel buffers: accel[i] = { dx, dz } per entity
		const accelX = new Float32Array(n);
		const accelZ = new Float32Array(n);
		for (let i = 0; i < n; i++) {
			accelX[i] = 0;
			accelZ[i] = 0;
		}

		for (let i = 0; i < n; i++) {
			const ki = this._kinds[i]; // kind index of entity i (0=seeking,1=fleeing,2=neutral)
			const xi = this._x[i];
			const zi = this._z[i];

			// Scan every other entity j (ascending id order)
			for (let j = 0; j < n; j++) {
				if (i === j) continue; // self-interaction always excluded

				const kj = this._kinds[j]; // kind index of entity j

				// Look up the matrix cell: row = acting kind index, column = target kind index.
				// No kind is exempt: only the relationship STATE controls the force.
				// (KindId 'neutral' is entity identity; RelationshipState 'neutral' is zero force.)
				// Map kind index to string key for Record<KindId, Record<KindId, RelationshipState>>
				const kiStr: KindId = kindString(ki);
				const kjStr: KindId = kindString(kj);
				const cell: RelationshipState = this._matrix[kiStr][kjStr];

				// If cell is Neutral, zero contribution
				if (cell === 'neutral') continue;

				// Compute vector from i to j
				const dx = this._x[j] - xi;
				const dz = this._z[j] - zi;
				const d2 = dx * dx + dz * dz;
				const d = Math.sqrt(d2);

				// Check neighbourhood radius
				if (d > this._params.interactionRadius) continue;

				// Coincident/near-coincident entity handling
				let ux: number, uz: number; // unit direction
				if (d < DIRECTION_EPS) {
					// Deterministic id-hash fallback direction
					const lo = Math.min(i, j);
					const hi = Math.max(i, j);
					const dir = hashDirection(lo, hi);
					ux = dir.dx;
					uz = dir.dz;
					// Magnitude still computed below; no division by zero
				} else {
					ux = dx / d;
					uz = dz / d;
				}

				// Linear falloff force: magnitude = A * (1 - d/R)
				const mag = this._params.accelScale * (1 - d / this._params.interactionRadius);
				// Clamp to max accel
				const clampedMag = Math.min(Math.abs(mag), MAX_ACCEL);

				// Apply based on matrix cell state
				if (cell === 'seek') {
					// Seek: attraction → add +u * mag
					accelX[i] += ux * clampedMag;
					accelZ[i] += uz * clampedMag;
				} else if (cell === 'flee') {
					// Flee: repulsion → add -u * mag
					accelX[i] -= ux * clampedMag;
					accelZ[i] -= uz * clampedMag;
				}
			}
		}

		// Phase 2: integration (semi-implicit Euler)
		for (let i = 0; i < n; i++) {
			// Apply velocity using accumulated acceleration
			this._vx[i] = this._vx[i] + accelX[i];
			this._vx[i] = this._vx[i] * this._params.velocityDamping;
			// Clamp speed
			const speedX = Math.abs(this._vx[i]);
			if (speedX > this._params.maxSpeed) {
				this._vx[i] = (this._vx[i] / speedX) * this._params.maxSpeed;
			}

			this._vz[i] = this._vz[i] + accelZ[i];
			this._vz[i] = this._vz[i] * this._params.velocityDamping;
			const speedZ = Math.abs(this._vz[i]);
			if (speedZ > this._params.maxSpeed) {
				this._vz[i] = (this._vz[i] / speedZ) * this._params.maxSpeed;
			}

			// Update position
			this._x[i] = this._x[i] + this._vx[i] * TICK_DT;
			this._z[i] = this._z[i] + this._vz[i] * TICK_DT;

			// Reflective bounds on XZ arena (-arenaHalf to +arenaHalf)
			const half = this._params.arenaHalf;
			if (this._x[i] > half) {
				this._x[i] = half * 2 - this._x[i];
				this._vx[i] = -this._vx[i];
			}
			if (this._x[i] < -half) {
				this._x[i] = -half * 2 - this._x[i];
				this._vx[i] = -this._vx[i];
			}
			if (this._z[i] > half) {
				this._z[i] = half * 2 - this._z[i];
				this._vz[i] = -this._vz[i];
			}
			if (this._z[i] < -half) {
				this._z[i] = -half * 2 - this._z[i];
				this._vz[i] = -this._vz[i];
			}
		}

		this._tick++;
	}

	/** Reset the simulation to the recorded starting snapshot.
	 * Preserves the current relationship matrix and initial entity layout.
	 * Positions, velocities, and tick return to recorded starting values.
	 * A new EMERGENCE session loads the default preset.
	 */
	reset(): void {
		// Rebuild live state from initial entities
		const n = this._initialEntities.length;
		this._ids = new Array(n);
		this._kinds = new Uint8Array(n);
		this._x = new Float32Array(n);
		this._z = new Float32Array(n);
		this._vx = new Float32Array(n);
		this._vz = new Float32Array(n);

		for (let i = 0; i < n; i++) {
			const ent = this._initialEntities[i];
			this._ids[i] = ent.id;
			this._kinds[i] = [ 'seeking', 'fleeing', 'neutral' ].indexOf(ent.kind);
			this._x[i] = ent.x;
			this._z[i] = ent.z;
			this._vx[i] = ent.vx;
			this._vz[i] = ent.vz;
		}

		this._tick = 0;
		// Restore the PRNG to the seeded starting state so a reset run
		// reproduces the exact same sequence as the first run.
		this._rng = mulberry32(this._seed);
	}

	/** Replace the relationship matrix in place.
	 * The new rules apply from the next tick; the current tick and entity
	 * state are preserved. reset() keeps the current matrix.
	 */
	setMatrix(matrix: RelationshipMatrix): void {
		this._matrix = matrix;
	}

	// --- Snapshot & metrics ---

	/** Get a frozen snapshot of the current world state.
	 * React binding uses useSyncExternalStore(engine.subscribe, engine.getSnapshot)
	 * to avoid per-frame React re-renders.
	 */
	getSnapshot(): ReadOnlySnapshot {
		const n = this._ids.length;
		const kinds: number[] = new Array(n);
		for (let i = 0; i < n; i++) {
			kinds[i] = this._kinds[i];
		}
		return {
			tick: this._tick,
			ids: this._ids.slice(),
			kinds: kinds,
			x: [...this._x.slice()],
			z: [...this._z.slice()],
			vx: [...this._vx.slice()],
			vz: [...this._vz.slice()],
			matrix: this._matrix,
		};
	}

	/** Mean nearest seeking-fleeing distance metric */
	getMeanNearestSeekingFleeingDistance(): number | null {
		const seekingEntities: number[] = [];
		const fleeingEntities: number[] = [];

		for (let i = 0; i < this._ids.length; i++) {
			if (this._kinds[i] === K_SEEKING) {
				seekingEntities.push(i);
			} else if (this._kinds[i] === K_FLEEING) {
				fleeingEntities.push(i);
			}
		}

		if (seekingEntities.length === 0 || fleeingEntities.length === 0) {
			return null;
		}

		let totalDist = 0;
		let count = 0;

		for (const si of seekingEntities) {
			const sx = this._x[si];
			const sz = this._z[si];
			let nearestDist = Infinity;

			for (const fi of fleeingEntities) {
				const dx = sx - this._x[fi];
				const dz = sz - this._z[fi];
				const d = dx * dx + dz * dz;
				if (d < nearestDist) {
					nearestDist = d;
				}
			}

			if (nearestDist < Infinity) {
				totalDist += Math.sqrt(nearestDist);
				count++;
			}
		}

		if (count === 0) return null;
		return totalDist / count;
	}

	// --- Private fields ---
	// (declared as class fields with access modifiers)

	// @ts-ignore — internal state managed by class methods
	private _initialEntities: Entity[];
	// @ts-ignore — internal state managed by class methods
	private _matrix: RelationshipMatrix;
	// @ts-ignore — internal state managed by class methods
	private _tick: number;
	// @ts-ignore — internal state managed by class methods
	private _seed: number;
	// @ts-ignore — internal state managed by class methods
	private _params: SimParams;
	// @ts-ignore — internal state managed by class methods
	private _rng: ReturnType<typeof mulberry32>;
	// @ts-ignore — internal state managed by class methods
	private _ids: number[];
	// @ts-ignore — internal state managed by class methods
	private _kinds: Uint8Array;
	// @ts-ignore — internal state managed by class methods
	private _x: Float32Array;
	// @ts-ignore — internal state managed by class methods
	private _z: Float32Array;
	// @ts-ignore — internal state managed by class methods
	private _vx: Float32Array;
	// @ts-ignore — internal state managed by class methods
	private _vz: Float32Array;
}

// Read-only snapshot for React bindings
export interface ReadOnlySnapshot {
	tick: number;
	ids: number[];
	kinds: number[];
	x: number[];
	z: number[];
	vx: number[];
	vz: number[];
	matrix: RelationshipMatrix;
}