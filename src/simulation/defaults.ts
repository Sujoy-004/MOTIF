//
// Default parameters and default experiment preset.
//
// Provisional implementation choices — not approved thresholds.
// All numeric parameters can be reconfigured through the UI matrix editor.
//
// Per D-09: Three kinds Seeking/Fleeing/Neutral, directed asymmetric 3×3 matrix,
// all nine cells editable including same-kind diagonals.
// Per D-10: ordered pairs evaluated independently.
// Per D-12: deterministic reset and replay under same build/seeds/inputs.
//

import type { SimParams, RelationshipMatrix, Entity } from './types.ts';
import { mulberry32 } from './rng.ts';

// Default matrix (row acts → column target):
// Seeking: [Seek, Seek, Neutral]
// Fleeing: [Flee, Flee, Neutral]
// Neutral: [Neutral, Neutral, Neutral]
//
// This gives opposing chase/flee (Seeking→Fleeing = Seek vs Fleeing→Seeking = Flee),
// same-kind diagonal behaviour (cohesion/dispersion), and a genuinely neutral kind.
// Every cell stays editable.
//
// Kind names are labels, not fixed behaviour — every cell is editable per D-09.
// Self-interaction always excluded.
//
// [CITED: 02-CONTEXT.md:57-65] Three kinds, directed asymmetric 3×3 matrix, all nine cells editable.

export const DEFAULT_MATRIX: RelationshipMatrix = {
	seeking: { seeking: 'seek', fleeing: 'seek', neutral: 'neutral' },
	fleeing: { seeking: 'flee', fleeing: 'flee', neutral: 'neutral' },
	neutral: { seeking: 'neutral', fleeing: 'neutral', neutral: 'neutral' },
};

// Default experiment: 14 Seeking, 8 Fleeing, 6 Neutral = 28 total, seeded deterministically.
// Per D-12: deterministic seed. Per UI-SPEC: Chase/Flee preset.
// Initially paused at tick 0.

export const DEFAULT_POPULATION = 28;
export const DEFAULT_SEEKING_COUNT = 14;
export const DEFAULT_FLEEING_COUNT = 8;
export const DEFAULT_NEUTRAL_COUNT = 6;

// Default simulation parameters — provisional implementation choices,
// not approved design thresholds. Calibrate during execution if behaviour is poor;
// DESIGN-SPEC §12.2 TBDs stay TBD.
// [CITED: 02-RESEARCH.md:140-153]

export const DEFAULT_PARAMS: SimParams = {
	interactionRadius: 3.0,
	accelScale: 4.0,
	maxAccel: 20.0,
	velocityDamping: 0.99,
	maxSpeed: 4.0,
	arenaHalf: 8,
	coincidentEpsilon: 1e-6,
	gravity: 0,
};

// Default experiment seed. Per D-12: deterministic seeding.
export const DEFAULT_SEED = 1337;

// Seeded starting snapshot for the default Chase / Flee experiment.
// Positions are uniform over a disc inside the arena and initial headings
// come from the same PRNG stream, so the layout is non-degenerate yet fully
// reproducible for a given seed. Provisional implementation choices only.
export function createDefaultEntities(seed: number = DEFAULT_SEED): Entity[] {
	const rng = mulberry32(seed);
	const entities: Entity[] = [];
	const spawnRadius = DEFAULT_PARAMS.arenaHalf * 0.85;

	for (let i = 0; i < DEFAULT_POPULATION; i++) {
		const kind = i < DEFAULT_SEEKING_COUNT
			? 'seeking'
			: i < DEFAULT_SEEKING_COUNT + DEFAULT_FLEEING_COUNT
				? 'fleeing'
				: 'neutral';

		// Uniform over a disc: sqrt of a uniform radius avoids centre bias.
		const placeAngle = rng() * Math.PI * 2;
		const placeRadius = Math.sqrt(rng()) * spawnRadius;
		const heading = rng() * Math.PI * 2;
		const speed = 0.8;

		entities.push({
			id: i,
			kind,
			x: Math.cos(placeAngle) * placeRadius,
			z: Math.sin(placeAngle) * placeRadius,
			vx: Math.cos(heading) * speed,
			vz: Math.sin(heading) * speed,
		});
	}

	return entities;
}