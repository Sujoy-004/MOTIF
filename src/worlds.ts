//
// MOTIF — Five worlds metadata
// D-04: Five worlds released sequentially; World 01 EMERGENCE is the only active target.
// Worlds 02–05 are visible but non-interactive, marked Coming Soon.
//
// Per 02-CONTEXT.md D-02: DOM-first semantic shell with accessible navigation.
// Per 02-UI-SPEC.md: five world cards, responsive grid, only 01 EMERGENCE interactive.
//

export type WorldId = '01' | '02' | '03' | '04' | '05';

export interface WorldMetadata {
	id: WorldId;
	title: string;
	description: string;
	status: 'active' | 'coming-soon';
}

/** All five worlds in product order. Only 01 EMERGENCE is active. */
export const worldsMetadata: WorldMetadata[] = [
	{
		id: '01',
		title: '01 EMERGENCE',
		description: 'Build conditions and watch autonomous interactions produce outcomes.',
		status: 'active',
	},
	{
		id: '02',
		title: '02 SPATIAL',
		description: 'Unusual spatial relationships and changing spatial continuity.',
		status: 'coming-soon',
	},
	{
		id: '03',
		title: '03 ENVIRONMENT',
		description: 'Indirect environmental control — manipulate conditions, not objects.',
		status: 'coming-soon',
	},
	{
		id: '04',
		title: '04 TOPOLOGY',
		description: 'Dynamic topology — change connections, boundaries and structural relationships.',
		status: 'coming-soon',
	},
	{
		id: '05',
		title: '05 CONTROL',
		description: 'Non-traditional control — control relationships, unusual motion, timing and orientation.',
		status: 'coming-soon',
	},
];