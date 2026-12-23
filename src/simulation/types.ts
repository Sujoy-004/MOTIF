//
// MOTIF Simulation Types (pure TypeScript, no React/Three.js dependencies)
//
// Authoritative definitions for the ExperimentEngine simulation core.
//

export type KindId = 'seeking' | 'fleeing' | 'neutral';

export const KIND_IDS: KindId[] = ['seeking', 'fleeing', 'neutral'];

export type RelationshipState = 'seek' | 'flee' | 'neutral';

export type RelationshipMatrix = Record<KindId, Record<KindId, RelationshipState>>;

export interface SimParams {
	interactionRadius: number;
	accelScale: number;
	maxAccel: number;
	velocityDamping: number;
	maxSpeed: number;
	arenaHalf: number;
	coincidentEpsilon: number;
	gravity: number;
}

// World state: all arrays are parallel, indexed by entity id (ascending canonical order)
export interface Entity {
	id: number;
	kind: KindId;
	x: number;
	z: number;
	vx: number;
	vz: number;
}

export interface WorldState {
	tick: number;
	nextId: number;
	ids: number[];
	kinds: Uint8Array; // index into KIND_IDS: 0=seeking, 1=fleeing, 2=neutral
	x: number[];
	z: number[];
	vx: number[];
	vz: number[];
	matrix: RelationshipMatrix;
}