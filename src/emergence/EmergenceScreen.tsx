// MOTIF — EMERGENCE gameplay screen
// D-02: DOM-first semantic screen with R3F canvas rendering.
// Per D-09: directed asymmetric 3×3 matrix; all nine cells editable, including
// same-kind diagonals; Neutral KIND is not exempt from the matrix.
// Per D-10: ordered pairs evaluated independently.
// Per D-12: deterministic reset and replay under same build/seeds/inputs.
//
// Layout follows 02-UI-SPEC.md Screen B:
//   <header> back + h1 + status chip (role="status")
//   <main> viewport + readout + controls + matrix + legend + prototype note
//
import { Component, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Canvas, type ThreeEvent } from '@react-three/fiber';
import {
	ExperimentEngine,
	type KindId,
	type RelationshipState,
	type RelationshipMatrix,
	type Entity,
} from '../simulation/engine';
import { DEFAULT_MATRIX, DEFAULT_PARAMS, DEFAULT_SEED, createDefaultEntities } from '../simulation/defaults';
import '../styles.css';

const KINDS: readonly KindId[] = ['seeking', 'fleeing', 'neutral'];
const STATES: readonly RelationshipState[] = ['seek', 'flee', 'neutral'];

const KIND_LABELS: Record<KindId, string> = {
	seeking: 'Seeking',
	fleeing: 'Fleeing',
	neutral: 'Neutral',
};

const STATE_LABELS: Record<RelationshipState, string> = {
	seek: 'Seek',
	flee: 'Flee',
	neutral: 'Neutral',
};

const STATE_GLYPHS: Record<RelationshipState, string> = {
	seek: '+',
	flee: '−',
	neutral: '·',
};

const SHAPE_NAMES: Record<KindId, string> = {
	seeking: 'octahedron',
	fleeing: 'tetrahedron',
	neutral: 'torus ring',
};

const MAX_ENTITIES = 120;
const RETICLE_STEP = 0.5;
const PICK_RADIUS = 1.2;

const clampToArena = (value: number) =>
	Math.min(DEFAULT_PARAMS.arenaHalf - 0.5, Math.max(-(DEFAULT_PARAMS.arenaHalf - 0.5), value));

interface EntityView {
	id: number;
	kind: KindId;
	x: number;
	z: number;
}

// Shape glyph used in the DOM legend and matrix headers (non-colour cue).
function KindGlyph({ kind }: { kind: KindId }) {
	if (kind === 'seeking') {
		return (
			<svg viewBox="0 0 16 16" aria-hidden="true">
				<polygon points="8,2 14,8 8,14 2,8" fill="currentColor" />
			</svg>
		);
	}
	if (kind === 'fleeing') {
		return (
			<svg viewBox="0 0 16 16" aria-hidden="true">
				<polygon points="8,2 14,13 2,13" fill="currentColor" />
			</svg>
		);
	}
	return (
		<svg viewBox="0 0 16 16" aria-hidden="true">
			<circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
		</svg>
	);
}

// R3F entity mesh: distinct geometry per kind, colour only as a secondary cue.
function EntityMesh({ entity }: { entity: EntityView }) {
	const position: [number, number, number] = [entity.x, 0, entity.z];
	if (entity.kind === 'seeking') {
		return (
			<mesh position={position} name="entity-seeking">
				<octahedronGeometry args={[0.28]} />
				<meshStandardMaterial color="#6FA8FF" flatShading roughness={0.35} metalness={0.1} />
			</mesh>
		);
	}
	if (entity.kind === 'fleeing') {
		return (
			<mesh position={position} name="entity-fleeing">
				<tetrahedronGeometry args={[0.3]} />
				<meshStandardMaterial
					color="#F0A93B"
					emissive="#F0A93B"
					emissiveIntensity={0.25}
					roughness={0.25}
					metalness={0.4}
				/>
			</mesh>
		);
	}
	return (
		<mesh position={position} name="entity-neutral">
			<torusGeometry args={[0.24, 0.08, 8, 16]} />
			<meshStandardMaterial color="#A9B6C2" roughness={0.5} metalness={0.6} />
		</mesh>
	);
}

// Deterministic position/heading for entities added after the preset.
function makeExtraEntity(id: number, kind: KindId, x?: number, z?: number): Entity {
	const angle = id * 2.399963229728653; // golden angle
	const radius = 0.8 + (id % 12) * 0.25;
	return {
		id,
		kind,
		x: clampToArena(x ?? Math.cos(angle) * radius),
		z: clampToArena(z ?? Math.sin(angle) * radius),
		vx: Math.cos(angle) * 0.8,
		vz: Math.sin(angle) * 0.8,
	};
}

function snapshotToEntityViews(engine: ExperimentEngine): EntityView[] {
	const snapshot = engine.getSnapshot();
	const kindMap: Record<number, KindId> = { 0: 'seeking', 1: 'fleeing', 2: 'neutral' };
	const views: EntityView[] = [];
	for (let i = 0; i < snapshot.ids.length; i++) {
		views.push({
			id: snapshot.ids[i],
			kind: kindMap[snapshot.kinds[i]],
			x: snapshot.x[i],
			z: snapshot.z[i],
		});
	}
	return views;
}

function WebGLFallback() {
	return (
		<div className="webgl-fallback" data-testid="webgl-fallback">
			<h3>3D view unavailable</h3>
			<p>
				This browser could not start the 3D view the simulation needs. Try a current browser with WebGL2
				enabled. The controls and matrix stay visible, but the simulation cannot be observed.
			</p>
		</div>
	);
}

// Catches WebGL/context failures thrown by the R3F canvas.
class CanvasErrorBoundary extends Component<
	{ onError: () => void; fallback: ReactNode; children: ReactNode },
	{ failed: boolean }
> {
	state = { failed: false };

	static getDerivedStateFromError() {
		return { failed: true };
	}

	componentDidCatch() {
		this.props.onError();
	}

	render() {
		return this.state.failed ? this.props.fallback : this.props.children;
	}
}

export default function EmergenceScreen({ onReturn }: { onReturn: () => void }) {
	const [initialEntities, setInitialEntities] = useState<Entity[]>(() => createDefaultEntities(DEFAULT_SEED));
	const [matrix, setMatrix] = useState<RelationshipMatrix>(() => ({ ...DEFAULT_MATRIX }));
	const [paused, setPaused] = useState(true);
	const [tick, setTick] = useState(0);
	const [statusMessage, setStatusMessage] = useState('Paused');
	const [rulesNote, setRulesNote] = useState('');
	const [selectedKind, setSelectedKind] = useState<KindId>('seeking');
	const [tool, setTool] = useState<'place' | 'remove' | null>(null);
	const [reticle, setReticle] = useState({ x: 0, z: 0 });
	const [webglFailed, setWebglFailed] = useState(false);
	const [reducedMotion, setReducedMotion] = useState(
		() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
	);

	const headingRef = useRef<HTMLHeadingElement>(null);
	const toolGroupRef = useRef<HTMLDivElement>(null);

	// One engine per starting snapshot. Matrix changes are applied in place so
	// they take effect from the next tick (UI-SPEC control behaviour).
	const engine = useMemo(
		() => new ExperimentEngine(initialEntities, matrix, DEFAULT_SEED, DEFAULT_PARAMS),
		// eslint-disable-next-line react-hooks/exhaustive-deps -- matrix applied via setMatrix below
		[initialEntities],
	);

	useEffect(() => {
		engine.setMatrix(matrix);
	}, [engine, matrix]);

	useEffect(() => {
		headingRef.current?.focus();
	}, []);

	useEffect(() => {
		setTick(0);
	}, [engine]);

	useEffect(() => {
		const query = window.matchMedia('(prefers-reduced-motion: reduce)');
		const onChange = () => setReducedMotion(query.matches);
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	}, []);

	// Fixed-step run loop while not paused: whole 1/60 s ticks.
	useEffect(() => {
		if (paused) return;
		let frame = 0;
		let last = performance.now();
		let accumulator = 0;
		const stepMs = 1000 / 60;
		const onFrame = (now: number) => {
			accumulator += now - last;
			last = now;
			let steps = 0;
			while (accumulator >= stepMs && steps < 5) {
				engine.stepWorld();
				accumulator -= stepMs;
				steps++;
			}
			if (steps > 0) setTick(engine.tick);
			frame = requestAnimationFrame(onFrame);
		};
		frame = requestAnimationFrame(onFrame);
		return () => cancelAnimationFrame(frame);
	}, [paused, engine]);

	const entities = snapshotToEntityViews(engine);
	const separation = engine.getMeanNearestSeekingFleeingDistance();
	const counts = engine.kindCounts;
	const atCap = entities.length >= MAX_ENTITIES;
	const cannotAddFive = entities.length + 5 > MAX_ENTITIES;

	const handleStartPause = () => {
		const nextPaused = !paused;
		setPaused(nextPaused);
		setStatusMessage(nextPaused ? 'Paused' : 'Running');
	};

	const handleReset = () => {
		engine.reset();
		setTick(0);
		setPaused(true);
		setRulesNote('');
		setStatusMessage('Reset to tick 0');
	};

	const handleStep = () => {
		if (!paused) return;
		engine.stepWorld();
		setTick(engine.tick);
		setStatusMessage('Stepped one tick');
	};

	const handleMatrixChange = (acting: KindId, target: KindId, state: RelationshipState) => {
		setMatrix(prev => ({ ...prev, [acting]: { ...prev[acting], [target]: state } }));
		setRulesNote(
			'Rules updated. Changes apply from the next tick — reset to rerun from the starting configuration.',
		);
		setStatusMessage(`Rules updated: ${KIND_LABELS[acting]} acting on ${KIND_LABELS[target]} = ${STATE_LABELS[state]}`);
	};

	const appendEntities = (items: Entity[]) => {
		setPaused(true);
		setInitialEntities(prev => [...prev, ...items]);
	};

	const handleAddFive = () => {
		if (cannotAddFive) return;
		const nextId = initialEntities.reduce((max, entity) => Math.max(max, entity.id), -1) + 1;
		appendEntities(Array.from({ length: 5 }, (_, i) => makeExtraEntity(nextId + i, selectedKind)));
		setStatusMessage(`Added 5 ${KIND_LABELS[selectedKind]} entities`);
	};

	const applyTool = (x: number, z: number) => {
		if (!tool) return;
		if (tool === 'place') {
			if (atCap) return;
			const nextId = initialEntities.reduce((max, entity) => Math.max(max, entity.id), -1) + 1;
			appendEntities([makeExtraEntity(nextId, selectedKind, x, z)]);
			setStatusMessage(`Placed one ${KIND_LABELS[selectedKind]} entity`);
			return;
		}
		let nearest: EntityView | null = null;
		let nearestDistance = Infinity;
		for (const entity of entities) {
			const distance = Math.hypot(entity.x - x, entity.z - z);
			if (distance < nearestDistance) {
				nearestDistance = distance;
				nearest = entity;
			}
		}
		if (!nearest || nearestDistance > PICK_RADIUS) return;
		setPaused(true);
		setInitialEntities(prev => prev.filter(entity => entity.id !== nearest.id));
		setStatusMessage('Removed one entity');
	};

	const handleFloorPointer = (event: ThreeEvent<PointerEvent>) => {
		event.stopPropagation();
		applyTool(event.point.x, event.point.z);
	};

	const handleViewportKey = (event: KeyboardEvent<HTMLDivElement>) => {
		const move = (dx: number, dz: number) => {
			setReticle(prev => ({ x: clampToArena(prev.x + dx), z: clampToArena(prev.z + dz) }));
			event.preventDefault();
		};
		switch (event.key) {
			case 'ArrowLeft': return move(-RETICLE_STEP, 0);
			case 'ArrowRight': return move(RETICLE_STEP, 0);
			case 'ArrowUp': return move(0, -RETICLE_STEP);
			case 'ArrowDown': return move(0, RETICLE_STEP);
			case 'Enter':
			case ' ':
				event.preventDefault();
				applyTool(reticle.x, reticle.z);
				return;
			case 'Home':
				event.preventDefault();
				setReticle({ x: 0, z: 0 });
				return;
			case 'Escape':
				setTool(null);
				toolGroupRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
				return;
			default:
		}
	};

	const matrixRows: ReactNode = KINDS.map(acting => (
		<tr key={acting}>
			<th scope="row">
				<KindGlyph kind={acting} /> {KIND_LABELS[acting]}
			</th>
			{KINDS.map(target => {
				const state = matrix[acting][target];
				return (
					<td key={target} data-state={state}>
						<span aria-hidden="true" className="state-glyph">{STATE_GLYPHS[state]}</span>
						<select
							aria-label={`${KIND_LABELS[acting]} acting on ${KIND_LABELS[target]}`}
							data-testid={`matrix-cell-${acting}-${target}`}
							value={state}
							disabled={!paused}
							onChange={event => handleMatrixChange(acting, target, event.target.value as RelationshipState)}
						>
							{STATES.map(option => (
								<option key={option} value={option}>
									{STATE_LABELS[option]}
								</option>
							))}
						</select>
					</td>
				);
			})}
		</tr>
	));

	return (
		<div className="emergence-screen">
			<header className="emergence-header">
				<button
					className="return-button"
					onClick={onReturn}
					aria-label="Back to worlds"
					data-testid="focus-ring"
				>
					← Back to worlds
				</button>
				<h1 ref={headingRef} tabIndex={-1}>01 EMERGENCE</h1>
				<p className="emergence-subtitle">Free Experiment sandbox · prototype</p>
				<span className="status-chip" role="status" aria-live="polite" data-testid="sim-status">
					{statusMessage}
				</span>
			</header>

			<main className="emergence-main">
				<section className="viewport-section" aria-labelledby="simulation-heading">
					<h2 id="simulation-heading" className="label">Simulation</h2>
					<p className="preset-label">Preset: Chase / Flee</p>
					<div
						className="viewport"
						data-testid="viewport"
						tabIndex={0}
						role="group"
						aria-label="Simulation viewport"
						aria-describedby="viewport-help"
						onKeyDown={handleViewportKey}
					>
						<p id="viewport-help" className="sr-only">
							Use arrow keys to move the reticle, Enter or Space to apply the active tool, Home to
							recentre and Escape to disarm the tool.
						</p>
						{entities.length === 0 && (
							<p className="viewport-overlay">
								No entities. Choose a kind, then place entities in the view or use Add 5.
							</p>
						)}
						<CanvasErrorBoundary onError={() => setWebglFailed(true)} fallback={<WebGLFallback />}>
							<Canvas
								className="sim-canvas"
								camera={{ position: [0, 18, 16], fov: 55, near: 0.1, far: 100 }}
								onCreated={({ scene, camera }) => {
									camera.lookAt(0, 0, 0);
									camera.updateProjectionMatrix();
									// Stable inspection hooks for the Playwright acceptance tests (D-04).
									const hooks = window as unknown as { __motifScene?: unknown; __motifCamera?: unknown };
									hooks.__motifScene = scene;
									hooks.__motifCamera = camera;
								}}
								fallback={<WebGLFallback />}
							>
								<ambientLight intensity={0.6} />
								<directionalLight intensity={1.1} position={[10, 12, 10]} />
								<gridHelper args={[16, 16, '#1C262E', '#162027']} />
								<mesh
									name="simulation-floor"
									rotation={[-Math.PI / 2, 0, 0]}
									position={[0, -0.02, 0]}
									onPointerDown={handleFloorPointer}
								>
									<planeGeometry args={[16, 16]} />
									<meshStandardMaterial color="#0B0F13" />
								</mesh>
								{entities.map(entity => (
									<EntityMesh key={entity.id} entity={entity} />
								))}
								{tool && (
									<mesh name="reticle" position={[reticle.x, 0.02, reticle.z]} rotation={[-Math.PI / 2, 0, 0]}>
										<ringGeometry args={[0.3, 0.38, 24]} />
										<meshBasicMaterial color="#4CC9C0" />
									</mesh>
								)}
							</Canvas>
						</CanvasErrorBoundary>
					</div>
					{reducedMotion && (
						<p className="reduced-motion-note">Reduced motion is on: your system setting is being honoured.</p>
					)}
				</section>

				<div className="emergence-rail">
					<section className="readout-section" aria-labelledby="readout-heading">
						<h2 id="readout-heading">Readout</h2>
						<div className="readout">
							<dl>
								<dt>Status</dt>
								<dd>{paused ? 'Paused' : 'Running'}</dd>
								<dt>Tick</dt>
								<dd data-testid="tick"><span data-testid="readout-tick">{tick}</span></dd>
								<dt>Entities total</dt>
								<dd data-testid="entities"><span data-testid="readout-entities">{entities.length}</span></dd>
								<dt>By kind</dt>
								<dd>
									<div className="kind-chips" data-testid="kind-counts">
										<span className="kind-chip seeking"><KindGlyph kind="seeking" /> {counts.seeking} Seeking</span>
										<span className="kind-chip fleeing"><KindGlyph kind="fleeing" /> {counts.fleeing} Fleeing</span>
										<span className="kind-chip neutral"><KindGlyph kind="neutral" /> {counts.neutral} Neutral</span>
									</div>
								</dd>
								<dt>Seek–Flee separation</dt>
								<dd>
									<span data-testid="metric">
										<span data-testid="readout-separation">
											{separation === null ? '—' : separation.toFixed(6)}
										</span>
									</span>{' '}
									<small>mean nearest distance between a Seeking and a Fleeing entity (null if either kind absent)</small>
								</dd>
								<dt>Seed</dt>
								<dd>{DEFAULT_SEED}</dd>
							</dl>
						</div>
					</section>

					<section className="experiment-controls" aria-labelledby="controls-heading">
						<h2 id="controls-heading">Experiment</h2>
						<div className="controls-panel">
							<button
								className="control-button"
								data-testid="btn-start-pause"
								onClick={handleStartPause}
								disabled={webglFailed}
								aria-label={paused ? 'Start simulation' : 'Pause simulation'}
							>
								{paused ? 'Start' : 'Pause'}
							</button>
							<button
								className="control-button"
								data-testid="btn-reset"
								onClick={handleReset}
								aria-label="Reset experiment to starting configuration"
							>
								Reset
							</button>
							<button
								className="control-button"
								data-testid="btn-step"
								onClick={handleStep}
								disabled={!paused}
								aria-label="Step one tick"
							>
								Step 1 tick
							</button>
						</div>
						<fieldset className="kind-picker">
							<legend>Kind to place</legend>
							{KINDS.map(kind => (
								<label key={kind}>
									<input
										type="radio"
										name="kind-to-place"
										value={kind}
										checked={selectedKind === kind}
										onChange={() => setSelectedKind(kind)}
									/>
									<KindGlyph kind={kind} /> {KIND_LABELS[kind]}
								</label>
							))}
						</fieldset>
						<div className="controls-panel" role="group" aria-label="Pointer tool" ref={toolGroupRef}>
							<button
								className="control-button"
								aria-pressed={tool === 'place'}
								onClick={() => setTool(tool === 'place' ? null : 'place')}
								disabled={webglFailed || atCap}
							>
								Place
							</button>
							<button
								className="control-button"
								aria-pressed={tool === 'remove'}
								onClick={() => setTool(tool === 'remove' ? null : 'remove')}
								disabled={webglFailed}
							>
								Remove
							</button>
							<button
								className="control-button"
								data-testid="btn-add-5"
								onClick={handleAddFive}
								disabled={webglFailed || cannotAddFive}
								aria-label={`Add 5 ${KIND_LABELS[selectedKind]} entities`}
							>
								Add 5
							</button>
						</div>
						{cannotAddFive && <p className="cap-note">Population limit reached (120). Remove entities to add more.</p>}
					</section>

					<section className="matrix-editor" aria-labelledby="matrix-heading">
						<h2 id="matrix-heading">Relationship matrix</h2>
						<p>Rows act on columns. Each cell sets what the row's kind does toward the column's kind.</p>
						<p>Kind names are labels, not fixed behaviour — every cell is editable.</p>
						<p>Diagonal cells apply between two distinct entities of the same kind.</p>
						<div className="matrix-table-wrap" tabIndex={0} role="region" aria-label="Relationship matrix scroll area">
							<table>
								<caption className="sr-only">Relationship matrix: rows act on columns</caption>
								<thead>
									<tr>
										<td />
										{KINDS.map(kind => (
											<th key={kind} scope="col"><KindGlyph kind={kind} /> {KIND_LABELS[kind]}</th>
										))}
									</tr>
								</thead>
								<tbody>{matrixRows}</tbody>
							</table>
						</div>
						{rulesNote && <p className="rules-note">{rulesNote}</p>}
					</section>

					<section className="legend" aria-labelledby="legend-heading">
						<h2 id="legend-heading">Legend</h2>
						<h3>Entity kinds</h3>
						<ul className="legend-kinds">
							{KINDS.map(kind => (
								<li key={kind} className="legend-kind">
									<span className={`legend-swatch ${kind}`}><KindGlyph kind={kind} /></span>
									{KIND_LABELS[kind]} · {SHAPE_NAMES[kind]}
								</li>
							))}
						</ul>
						<h3>Relationship states</h3>
						<ul className="legend-states">
							<li className="legend-state seek">Seek (+) moves toward the target kind</li>
							<li className="legend-state flee">Flee (−) moves away from the target kind</li>
							<li className="legend-state neutral">Neutral (·) no interaction contribution</li>
						</ul>
					</section>

				</div>

				<section className="proto-disclaimer" aria-labelledby="proto-heading">
					<h2 id="proto-heading">Prototype note</h2>
					<small>
						Prototype — not production-ready. This is a first playable slice, not a finished game. It
						is not scientifically validated, fully balanced or complete. Numeric parameters are
						provisional implementation choices. Challenges and progression are not included, and
						Worlds 02–05 are not implemented.
					</small>
				</section>
			</main>
		</div>
	);
}
