//
// MOTIF simulation unit tests — Node 26 native TypeScript type stripping.
//
// Run with: node --test tests/simulation.test.ts
// No test framework, no ts-node/tsx/Vitest: Node strips the type annotations.
// Relative imports therefore need explicit .ts extensions.
//
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { mulberry32 } from '../src/simulation/rng.ts';
import { ExperimentEngine } from '../src/simulation/engine.ts';
import { createDefaultEntities, DEFAULT_SEED, DEFAULT_POPULATION } from '../src/simulation/defaults.ts';
import type { KindId, RelationshipMatrix, RelationshipState, SimParams, Entity } from '../src/simulation/types.ts';

const DEFAULT_PARAMS: SimParams = {
	interactionRadius: 3.0,
	accelScale: 4.0,
	maxAccel: 20.0,
	velocityDamping: 0.99,
	maxSpeed: 4.0,
	arenaHalf: 8,
	coincidentEpsilon: 1e-6,
	gravity: 0,
};

function makeEntity(
	id: number,
	kind: Entity['kind'],
	x = 0,
	z = 0,
	vx = 0,
	vz = 0,
): Entity {
	return { id, kind, x, z, vx, vz };
}

function defaultMatrix(): RelationshipMatrix {
	return {
		seeking: { seeking: 'seek', fleeing: 'seek', neutral: 'neutral' },
		fleeing: { seeking: 'flee', fleeing: 'flee', neutral: 'neutral' },
		neutral: { seeking: 'neutral', fleeing: 'neutral', neutral: 'neutral' },
	};
}

function sequence(seed: number, count: number): number[] {
	const rng = mulberry32(seed);
	return Array.from({ length: count }, () => rng());
}

// -------------------------------------------------------
// RNG acceptance
// -------------------------------------------------------

describe('PRNG output validity', () => {
	it('every generated value is finite and within [0, 1)', () => {
		for (const seed of [0, 1, 42, 1337, 9999, 0xffffffff]) {
			const values = sequence(seed, 1000);
			for (const value of values) {
				assert.equal(Number.isFinite(value), true, `non-finite value for seed ${seed}`);
				assert.equal(value >= 0 && value < 1, true, `out of range: ${value} for seed ${seed}`);
			}
		}
	});

	it('same seed produces an identical sequence', () => {
		assert.deepEqual(sequence(42, 100), sequence(42, 100));
	});

	it('different seeds produce different sequences', () => {
		const a = sequence(42, 100);
		const b = sequence(1337, 100);
		assert.notDeepEqual(a, b);
	});

	it('seed 0 is usable and distinct from seed 1', () => {
		assert.notDeepEqual(sequence(0, 20), sequence(1, 20));
	});

	it('the optional second seed changes the sequence', () => {
		const first = mulberry32(42);
		const second = mulberry32(42, 7);
		const a = Array.from({ length: 20 }, () => first());
		const b = Array.from({ length: 20 }, () => second());
		assert.notDeepEqual(a, b);
	});

	it('produces a non-constant stream', () => {
		const values = sequence(42, 50);
		assert.equal(new Set(values).size, values.length);
	});
});

// -------------------------------------------------------
// Default experiment
// -------------------------------------------------------

describe('default experiment', () => {
	it(`has ${DEFAULT_POPULATION} entities with 14 seeking / 8 fleeing / 6 neutral`, () => {
		const entities = createDefaultEntities(DEFAULT_SEED);
		assert.equal(entities.length, DEFAULT_POPULATION);
		const counts = { seeking: 0, fleeing: 0, neutral: 0 };
		for (const entity of entities) counts[entity.kind]++;
		assert.deepEqual(counts, { seeking: 14, fleeing: 8, neutral: 6 });
	});

	it('generates a non-degenerate spatial distribution', () => {
		const entities = createDefaultEntities(DEFAULT_SEED);
		const positions = new Set(entities.map(e => `${e.x.toFixed(6)},${e.z.toFixed(6)}`));
		assert.equal(positions.size, entities.length, 'all starting positions are distinct');

		let maxDistance = 0;
		for (const a of entities) {
			for (const b of entities) {
				maxDistance = Math.max(maxDistance, Math.hypot(a.x - b.x, a.z - b.z));
			}
		}
		assert.ok(maxDistance > 4, `layout should span the arena (max distance ${maxDistance})`);
	});

	it('same seed reproduces the layout and a different seed changes it', () => {
		const a = createDefaultEntities(DEFAULT_SEED);
		const b = createDefaultEntities(DEFAULT_SEED);
		const c = createDefaultEntities(DEFAULT_SEED + 1);
		assert.deepEqual(a, b);
		assert.notDeepEqual(a, c);
	});
});

// -------------------------------------------------------
// Engine determinism and mechanics
// -------------------------------------------------------

describe('deterministic engine replay', () => {
	it('repeated runs with identical inputs produce identical states', () => {
		const makeEntities = (): Entity[] => [
			makeEntity(1, 'seeking', 1.5, 0.25),
			makeEntity(2, 'fleeing', -1.25, -0.5),
			makeEntity(3, 'neutral', 0.5, 2),
		];
		const run = (): number[] => {
			const engine = new ExperimentEngine(makeEntities(), defaultMatrix(), 1337, DEFAULT_PARAMS);
			for (let i = 0; i < 120; i++) engine.stepWorld();
			const snap = engine.getSnapshot();
			return [...snap.x, ...snap.z, ...snap.vx, ...snap.vz, snap.tick];
		};
		assert.deepEqual(run(), run());
	});
});

describe('in-place matrix updates', () => {
	it('apply without resetting the tick and survive reset', () => {
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'fleeing', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		engine.stepWorld();
		const tickBefore = engine.tick;
		const updated = defaultMatrix();
		updated.seeking.fleeing = 'flee';
		engine.setMatrix(updated);
		assert.equal(engine.tick, tickBefore);
		assert.deepEqual(engine.matrix, updated);
		engine.reset();
		assert.deepEqual(engine.matrix, updated);
	});
});

describe('fixed-tick advancement', () => {
	it('tick increments by exactly 1 per stepWorld', () => {
		const engine = new ExperimentEngine([makeEntity(1, 'seeking', 1, 0)], defaultMatrix(), 42, DEFAULT_PARAMS);
		assert.equal(engine.tick, 0);
		engine.stepWorld();
		assert.equal(engine.tick, 1);
		engine.stepWorld();
		assert.equal(engine.tick, 2);
	});
});

describe('seek interaction', () => {
	it('Seeking→Fleeing = Seek attracts the acting entity', () => {
		// Entity 0 sits at x=+1, target at x=-1: attraction must give vx < 0.
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'fleeing', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		assert.ok(engine.getSnapshot().vx[0] < 0, 'seeker accelerates toward the target');
	});
});

describe('flee interaction', () => {
	it('Fleeing→Seeking = Flee repels the acting entity', () => {
		// Entity 0 flees from a target at x=-1, so it must move in +x.
		const engine = new ExperimentEngine(
			[makeEntity(1, 'fleeing', 1, 0), makeEntity(2, 'seeking', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		assert.ok(engine.getSnapshot().vx[0] > 0, 'fleer accelerates away from the target');
	});
});

describe('independent reverse pairs', () => {
	it('changing B→A leaves A’s motion untouched and changes B’s', () => {
		const entities = [makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'fleeing', -1, 0)];
		const run = (reverse: 'seek' | 'flee') => {
			const matrix = defaultMatrix();
			matrix.seeking.fleeing = 'seek';
			matrix.fleeing.seeking = reverse;
			const engine = new ExperimentEngine(entities, matrix, 42, DEFAULT_PARAMS);
			engine.stepWorld();
			return engine.getSnapshot();
		};
		const seekRun = run('seek');
		const fleeRun = run('flee');
		assert.equal(seekRun.vx[0], fleeRun.vx[0], 'A→B cell unchanged ⇒ A unchanged');
		assert.notEqual(seekRun.vx[1], fleeRun.vx[1], 'B→A cell changed ⇒ B changed');
	});
});

describe('relationship matrix shape', () => {
	it('has all nine directed cells populated', () => {
		const matrix = defaultMatrix();
		let count = 0;
		for (const row of Object.keys(matrix) as (keyof RelationshipMatrix)[]) {
			for (const col of Object.keys(matrix[row])) {
				if (matrix[row][col as keyof typeof matrix[typeof row]] !== undefined) count++;
			}
		}
		assert.equal(count, 9);
	});
});

describe('same-kind diagonal interaction', () => {
	it('Seeking→Seeking = Seek pulls same-kind entities together', () => {
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'seeking', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.ok(snap.vx[0] < 0, 'entity at +1 moves toward -1');
		assert.ok(snap.vx[1] > 0, 'entity at -1 moves toward +1');
	});
});

describe('Neutral kind is not exempt from the matrix', () => {
	// Actor at x=+1, target at x=-1: the direction from actor to target is -x.
	const pair = (actorKind: KindId, targetKind: KindId): Entity[] => [
		makeEntity(1, actorKind, 1, 0),
		makeEntity(2, targetKind, -1, 0),
	];

	function matrixWith(row: KindId, col: KindId, state: RelationshipState): RelationshipMatrix {
		const matrix = defaultMatrix();
		matrix[row][col] = state;
		return matrix;
	}

	it('Seeking → Neutral = Seek attracts the Seeking actor', () => {
		const engine = new ExperimentEngine(
			pair('seeking', 'neutral'),
			matrixWith('seeking', 'neutral', 'seek'),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.ok(snap.vx[0] < 0, `expected attraction toward -x, got vx=${snap.vx[0]}`);
		assert.equal(snap.vx[1], 0, 'Neutral target has a Neutral own-row cell, so no force');
	});

	it('Seeking → Neutral = Flee repels the Seeking actor', () => {
		const engine = new ExperimentEngine(
			pair('seeking', 'neutral'),
			matrixWith('seeking', 'neutral', 'flee'),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.ok(snap.vx[0] > 0, `expected repulsion toward +x, got vx=${snap.vx[0]}`);
	});

	it('Neutral → Seeking = Seek attracts the Neutral actor', () => {
		const engine = new ExperimentEngine(
			pair('neutral', 'seeking'),
			matrixWith('neutral', 'seeking', 'seek'),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.ok(snap.vx[0] < 0, `expected attraction toward -x, got vx=${snap.vx[0]}`);
	});

	it('Fleeing → Neutral = Flee repels the Fleeing actor', () => {
		const engine = new ExperimentEngine(
			pair('fleeing', 'neutral'),
			matrixWith('fleeing', 'neutral', 'flee'),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.ok(snap.vx[0] > 0, `expected repulsion toward +x, got vx=${snap.vx[0]}`);
	});

	it('a Neutral relationship STATE contributes zero force', () => {
		// Both entities are non-neutral kinds: only the state is Neutral.
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'seeking', -1, 0)],
			matrixWith('seeking', 'seeking', 'neutral'),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.equal(snap.vx[0], 0);
		assert.equal(snap.vz[0], 0);
		assert.equal(snap.vx[1], 0);
		assert.equal(snap.vz[1], 0);
	});

	it('reverse pairs involving Neutral remain independent', () => {
		const entities = [makeEntity(1, 'neutral', 1, 0), makeEntity(2, 'seeking', -1, 0)];
		const run = (reverse: RelationshipState) => {
			const matrix = defaultMatrix();
			matrix.neutral.seeking = 'seek';
			matrix.seeking.neutral = reverse;
			const engine = new ExperimentEngine(entities, matrix, 42, DEFAULT_PARAMS);
			engine.stepWorld();
			return engine.getSnapshot();
		};
		const seekRun = run('seek');
		const fleeRun = run('flee');
		assert.equal(seekRun.vx[0], fleeRun.vx[0], 'Neutral→Seeking unchanged ⇒ Neutral actor unchanged');
		assert.notEqual(seekRun.vx[1], fleeRun.vx[1], 'Seeking→Neutral changed ⇒ Seeking actor changed');
	});

	it('two Neutral entities with Neutral cells produce no force', () => {
		const engine = new ExperimentEngine(
			[makeEntity(1, 'neutral', 1, 0), makeEntity(2, 'neutral', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.equal(snap.vx[0], 0);
		assert.equal(snap.vz[0], 0);
	});
});

describe('self-interaction exclusion', () => {
	it('a single entity does not accelerate itself', () => {
		const engine = new ExperimentEngine([makeEntity(1, 'seeking', 0, 0)], defaultMatrix(), 42, DEFAULT_PARAMS);
		engine.stepWorld();
		const snap = engine.getSnapshot();
		assert.equal(snap.vx[0], 0);
		assert.equal(snap.vz[0], 0);
	});
});

describe('coincident entities', () => {
	it('coincident distinct entities produce finite, deterministic velocities', () => {
		const makePair = (): Entity[] => [makeEntity(1, 'seeking', 0, 0), makeEntity(2, 'seeking', 0, 0)];
		const e1 = new ExperimentEngine(makePair(), defaultMatrix(), 42, DEFAULT_PARAMS);
		const e2 = new ExperimentEngine(makePair(), defaultMatrix(), 42, DEFAULT_PARAMS);
		e1.stepWorld();
		e2.stepWorld();
		const s1 = e1.getSnapshot();
		const s2 = e2.getSnapshot();
		for (const i of [0, 1]) {
			assert.equal(Number.isFinite(s1.vx[i]), true);
			assert.equal(Number.isFinite(s1.vz[i]), true);
			assert.equal(s1.vx[i], s2.vx[i]);
			assert.equal(s1.vz[i], s2.vz[i]);
		}
	});
});

describe('reset behaviour', () => {
	it('restores the starting snapshot and tick 0', () => {
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 10, 0), makeEntity(2, 'fleeing', -10, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		engine.stepWorld();
		engine.reset();
		const snap = engine.getSnapshot();
		assert.equal(snap.tick, 0);
		assert.equal(snap.x[0], 10);
		assert.equal(snap.z[0], 0);
		assert.equal(snap.vx[0], 0);
	});

	it('preserves the current relationship matrix', () => {
		const customMatrix: RelationshipMatrix = {
			seeking: { seeking: 'flee', fleeing: 'seek', neutral: 'neutral' },
			fleeing: { seeking: 'seek', fleeing: 'flee', neutral: 'neutral' },
			neutral: { seeking: 'neutral', fleeing: 'neutral', neutral: 'neutral' },
		};
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 10, 0), makeEntity(2, 'fleeing', -10, 0)],
			customMatrix,
			42,
			DEFAULT_PARAMS,
		);
		engine.stepWorld();
		engine.reset();
		assert.deepEqual(engine.matrix, customMatrix);
	});
});

describe('reflective bounds', () => {
	it('keeps every entity inside the arena over many ticks', () => {
		const entities = createDefaultEntities(DEFAULT_SEED);
		const engine = new ExperimentEngine(entities, defaultMatrix(), DEFAULT_SEED, DEFAULT_PARAMS);
		for (let i = 0; i < 600; i++) engine.stepWorld();
		const snap = engine.getSnapshot();
		for (let i = 0; i < snap.ids.length; i++) {
			assert.ok(Math.abs(snap.x[i]) <= DEFAULT_PARAMS.arenaHalf + 1e-6, `x[${i}] in bounds`);
			assert.ok(Math.abs(snap.z[i]) <= DEFAULT_PARAMS.arenaHalf + 1e-6, `z[${i}] in bounds`);
			assert.equal(Number.isFinite(snap.x[i]), true);
			assert.equal(Number.isFinite(snap.z[i]), true);
		}
	});
});

describe('instrument metric', () => {
	it('returns null when a required kind is absent', () => {
		const engine = new ExperimentEngine([makeEntity(1, 'seeking', 0, 0)], defaultMatrix(), 42, DEFAULT_PARAMS);
		assert.equal(engine.getMeanNearestSeekingFleeingDistance(), null);
	});

	it('returns a finite non-negative value when both kinds exist', () => {
		const engine = new ExperimentEngine(
			[makeEntity(1, 'seeking', 1, 0), makeEntity(2, 'fleeing', -1, 0)],
			defaultMatrix(),
			42,
			DEFAULT_PARAMS,
		);
		const metric = engine.getMeanNearestSeekingFleeingDistance();
		assert.notEqual(metric, null);
		assert.equal(Number.isFinite(metric as number), true);
		assert.ok((metric as number) >= 0);
	});
});
