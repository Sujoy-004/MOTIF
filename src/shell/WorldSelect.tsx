//
// MOTIF — Five-world shell (DOM-first semantic)
// D-02: DOM-first semantic shell with functional R3F/Three.js World 01 experience.
// World 01 EMERGENCE is the only active world; Worlds 02–05 are non-interactive "Coming Soon".
// Accessible: semantic HTML, keyboard tab order, Enter/Space activates.
//
// Structure:
//   <header> (MOTIF title + tagline)
//   <main> (world grid)
//   <footer> (privacy line)
//
// Per 02-UI-SPEC.md Screen A:
// - Responsive grid: <640px one column, 640-1023px two columns, ≥1024px three columns
// - Only Enter EMERGENCE is interactive (button)
// - Worlds 02–05: Coming Soon badges, no enabled links/buttons
// - Tab order: reaches only Enter EMERGENCE; Enter/Space activates
//

import { useEffect, useRef, type Ref } from 'react';
import { worldsMetadata } from '../worlds';
import '../styles.css';

/** World card list item */
function WorldListItem({
	id,
	title,
	description,
	status,
	onEnterEmergence,
	activeButtonRef,
}: {
	id: string;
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
			data-testid={isActive ? 'world-card-emergence' : `world-card-${id}`}
		>
			<article id={`world-${id}`}>
				<h3>{title}</h3>
				{isActive ? (
					<span className="active-badge">Active prototype</span>
				) : (
					<span className="coming-soon-badge" aria-label={`World ${id}: Coming Soon`}>
						Coming Soon
					</span>
				)}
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
			<header>
				<h1>MOTIF</h1>
				<p>Create systems. Experiment with possibilities. Discover outcomes you never explicitly designed.</p>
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