//
// MOTIF — Five-world shell (DOM-first semantic)
// D-02: DOM-first semantic shell with functional R3F/Three.js World 01 experience.
// World 01 EMERGENCE is the only active world; Worlds 02–05 are non-interactive "Coming Soon".
// Accessible: semantic HTML, keyboard tab order, Enter/Space activates.
//
// Observatory atlas composition:
//   - EMERGENCE features a procedural preview derived from the real default
//     simulation snapshot (28 entities, 14 Seek / 8 Flee / 6 Neutral, seed 1337).
//   - Worlds 02–05 each have a distinct static geometric plate representing
//     their theme; none is interactive.
//   - Only Enter EMERGENCE is focusable/clickable.
//
import { useEffect, useMemo, useRef, type Ref } from 'react';
import { worldsMetadata, type WorldId } from '../worlds';
import { createDefaultEntities, DEFAULT_SEED } from '../simulation/defaults';
import '../styles.css';

/** Procedural preview of the actual default EMERGENCE experiment. */
function EmergencePreview() {
	const entities = useMemo(() => createDefaultEntities(DEFAULT_SEED), []);
	// Project the 16x16 arena to a slightly oblique plate (SVG viewBox 0 0 360 180).
	const project = (x: number, z: number): [number, number] => {
		const u = (x + 8) / 16;
		const v = (z + 8) / 16;
		return [48 + u * 264 + (v - 0.5) * 16, 24 + v * 126];
	};
	const gridLines = Array.from({ length: 9 }, (_, i) => {
		const t = i / 8;
		const top = project(-8 + t * 16, -8);
		const bottom = project(-8 + t * 16, 8);
		const left = project(-8, -8 + t * 16);
		const right = project(8, -8 + t * 16);
		return { top, bottom, left, right };
	});
	const fleeing = entities.filter(e => e.kind === 'fleeing');
	return (
		<svg className="world-preview-svg" viewBox="0 0 360 180" role="img"
			aria-label="Procedural preview of the default 28-entity Chase / Flee experiment">
			<rect width="360" height="180" fill="#0B0F13" />
			<g stroke="#22303A" strokeWidth="0.7" fill="none">
				{gridLines.map((line, i) => (
					<g key={i}>
						<line x1={line.top[0]} y1={line.top[1]} x2={line.bottom[0]} y2={line.bottom[1]} />
						<line x1={line.left[0]} y1={line.left[1]} x2={line.right[0]} y2={line.right[1]} />
					</g>
				))}
			</g>
			{/* Default matrix tension: Seeking→Fleeing = Seek */}
			{entities.filter(e => e.kind === 'seeking').slice(0, 6).map(e => {
				let nearest = fleeing[0];
				let best = Infinity;
				for (const f of fleeing) {
					const d = Math.hypot(e.x - f.x, e.z - f.z);
					if (d < best) { best = d; nearest = f; }
				}
				const a = project(e.x, e.z);
				const b = project(nearest.x, nearest.z);
				return <line key={`v-${e.id}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}
					stroke="#4CC9C0" strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="2 3" />;
			})}
			{entities.map(e => {
				const [cx, cy] = project(e.x, e.z);
				if (e.kind === 'seeking') {
					return <polygon key={e.id} points={`${cx},${cy - 4.2} ${cx + 4.2},${cy} ${cx},${cy + 4.2} ${cx - 4.2},${cy}`}
						fill="#6FA8FF" fillOpacity="0.9" />;
				}
				if (e.kind === 'fleeing') {
					return <polygon key={e.id} points={`${cx},${cy - 4.5} ${cx + 4.2},${cy + 3.4} ${cx - 4.2},${cy + 3.4}`}
						fill="#F0A93B" fillOpacity="0.9" />;
				}
				return <circle key={e.id} cx={cx} cy={cy} r="3.4" fill="none" stroke="#A9B6C2" strokeWidth="1.6" />;
			})}
			<text x="14" y="166" fill="#7A8896" fontSize="8" fontFamily="ui-monospace, monospace" letterSpacing="1">
				PRESET: CHASE / FLEE · 28 ENTITIES · SEED {DEFAULT_SEED}
			</text>
		</svg>
	);
}

/** Distinct static visual identity for each unimplemented world. */
function WorldMotif({ id }: { id: WorldId }) {
	if (id === '02') {
		return (
			<svg className="world-preview-svg" viewBox="0 0 360 120" aria-hidden="true">
				<rect width="360" height="120" fill="#0B0F13" />
				<g fill="none" stroke="#3E5A66" strokeWidth="1">
					{[18, 32, 46, 60, 74].map((r, i) => (
						<rect key={i} x={180 - r * 1.5 + i * 5} y={60 - r * 0.62} width={r * 3} height={r * 1.24}
							transform={`rotate(${i * 4} 180 60)`} strokeOpacity={0.8 - i * 0.12} />
					))}
					<line x1="20" y1="60" x2="340" y2="60" stroke="#4CC9C0" strokeOpacity="0.35" strokeDasharray="3 4" />
				</g>
			</svg>
		);
	}
	if (id === '03') {
		return (
			<svg className="world-preview-svg" viewBox="0 0 360 120" aria-hidden="true">
				<rect width="360" height="120" fill="#0B0F13" />
				<g fill="none" stroke="#4A5E69" strokeWidth="1">
					{[0, 1, 2, 3, 4, 5].map(i => (
						<path key={i}
							d={`M 0 ${24 + i * 14} C 80 ${8 + i * 16}, 140 ${44 + i * 10}, 210 ${20 + i * 15} S 310 ${10 + i * 18}, 360 ${30 + i * 13}`}
							strokeOpacity={0.75 - i * 0.08} />
					))}
				</g>
				<circle cx="232" cy="58" r="24" fill="none" stroke="#4CC9C0" strokeOpacity="0.4" strokeWidth="1" />
			</svg>
		);
	}
	if (id === '04') {
		const nodes = [[48, 60], [104, 32], [116, 88], [180, 58], [238, 28], [244, 92], [306, 58]];
		const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [1, 2]];
		return (
			<svg className="world-preview-svg" viewBox="0 0 360 120" aria-hidden="true">
				<rect width="360" height="120" fill="#0B0F13" />
				<g stroke="#3E5A66" strokeWidth="1">
					{edges.map(([a, b], i) => (
						<line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
							strokeOpacity={i === 3 || i === 4 ? 0.85 : 0.45} />
					))}
				</g>
				{nodes.map(([x, y], i) => (
					<circle key={i} cx={x} cy={y} r={i === 3 ? 5 : 3.5}
						fill={i === 3 ? '#4CC9C0' : '#151B21'} stroke={i === 3 ? '#4CC9C0' : '#7A8896'} strokeWidth="1.2" />
				))}
			</svg>
		);
	}
	const ticks = Array.from({ length: 24 }, (_, i) => {
		const a = (i / 24) * Math.PI * 2;
		return { x1: 180 + Math.cos(a) * 30, y1: 60 + Math.sin(a) * 30,
			x2: 180 + Math.cos(a) * (i % 6 === 0 ? 42 : 36), y2: 60 + Math.sin(a) * (i % 6 === 0 ? 42 : 36) };
	});
	return (
		<svg className="world-preview-svg" viewBox="0 0 360 120" aria-hidden="true">
			<rect width="360" height="120" fill="#0B0F13" />
			<g stroke="#4A5E69" strokeWidth="1">
				{ticks.map((t, i) => <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />)}
				<circle cx="180" cy="60" r="30" fill="none" strokeOpacity="0.6" />
			</g>
			<path d="M 180 60 L 208 34" stroke="#4CC9C0" strokeWidth="1.6" strokeOpacity="0.8" />
			<circle cx="180" cy="60" r="3" fill="#4CC9C0" />
		</svg>
	);
}

/** World card list item */
function WorldListItem({
	id,
	title,
	description,
	status,
	onEnterEmergence,
	activeButtonRef,
}: {
	id: WorldId;
	title: string;
	description: string;
	status: 'active' | 'coming-soon';
	onEnterEmergence: () => void;
	activeButtonRef: Ref<HTMLButtonElement>;
}) {
	const isActive = status === 'active';

	return (
		<li
			key={id}
			aria-labelledby={`world-${id}`}
			className={isActive ? 'active-pro' : 'coming-soon'}
			data-preview={id}
			data-testid={isActive ? 'world-card-emergence' : `world-card-${id}`}
		>
			<article id={`world-${id}`}>
				<div className="world-visual">
					{isActive ? <EmergencePreview /> : <WorldMotif id={id} />}
					<span className="world-number" aria-hidden="true">{id}</span>
				</div>
				<div className="world-copy">
					<div className="world-copy-head">
						<h3>{title}</h3>
						{isActive ? (
							<span className="active-badge">Active prototype</span>
						) : (
							<span className="coming-soon-badge" aria-label={`World ${id}: Coming Soon`}>
								Coming Soon
							</span>
						)}
					</div>
					<p>{description}</p>
					{isActive && (
						<button
							type="button"
							ref={activeButtonRef}
							onClick={onEnterEmergence}
							aria-label="Enter EMERGENCE prototype"
							className="emergence-button"
							data-testid="enter-emergence"
						>
							Enter EMERGENCE
						</button>
					)}
				</div>
			</article>
		</li>
	);
}

/** Main five-world screen component */
export default function WorldSelect({
	onEnterEmergence,
	autoFocusEmergence = false,
}: {
	onEnterEmergence: () => void;
	autoFocusEmergence?: boolean;
}) {
	const emergenceButtonRef = useRef<HTMLButtonElement>(null);

	// After returning from EMERGENCE, restore focus once the shell has mounted.
	useEffect(() => {
		if (autoFocusEmergence) emergenceButtonRef.current?.focus();
	}, [autoFocusEmergence]);

	return (
		<div className="shell">
			<header className="shell-header">
				<div className="shell-brand">
					<h1>MOTIF</h1>
					<p className="shell-eyebrow" aria-hidden="true">
						Experimental observatory
					</p>
				</div>

				<p className="shell-tagline">
					Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.
				</p>
			</header>

			<main>
				<h2>Worlds</h2>
				<ul className="world-grid">
					{worldsMetadata.map((w) => (
						<WorldListItem
							key={w.id}
							{...w}
							onEnterEmergence={onEnterEmergence}
							activeButtonRef={emergenceButtonRef}
						/>
					))}
				</ul>
				<p className="scope-note">
					EMERGENCE is the only playable world in this prototype. Worlds 02–05 are not implemented.
				</p>
			</main>

			<footer>
				<p>Runs entirely in your browser. No accounts, no tracking, no data leaves this device.</p>
			</footer>
		</div>
	);
}
