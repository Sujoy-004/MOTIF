// MOTIF — Root application component
// View state: 'worlds' | 'emergence'
// DOM-first semantic shell (D-02) with five-world selection,
// transitions to EMERGENCE prototype when user presses Enter.
// No router library — single SPA with one view state.
// Dependencies: only React, ReactDOM, Vite plugins.
// No physics engine, no state library, no router, no CSS framework.

import { useState, useEffect } from 'react';
import './styles.css';
import WorldSelect from './shell/WorldSelect';
import EmergenceScreen from './emergence/EmergenceScreen';

// View state: 'worlds' shows the five-world main screen,
// 'emergence' shows the EMERGENCE gameplay screen.
type ViewState = 'worlds' | 'emergence';

export default function App() {
	const [view, setView] = useState<ViewState>('worlds');
	// Set when returning from EMERGENCE so the shell can restore keyboard focus.
	const [returnFocus, setReturnFocus] = useState(false);

	// When entering EMERGENCE from the world select, update document title
	useEffect(() => {
		if (view === 'emergence') {
			document.title = 'EMERGENCE — MOTIF';
		} else {
			document.title = 'MOTIF — Five worlds';
		}
	}, [view]);

	const handleEnterEmergence = () => {
		setReturnFocus(false);
		setView('emergence');
	};

	const handleReturnToWorlds = () => {
		setReturnFocus(true);
		setView('worlds');
	};

	if (view === 'worlds') {
		return (
			<WorldSelect
				onEnterEmergence={handleEnterEmergence}
				autoFocusEmergence={returnFocus}
			/>
		);
	}

	// EMERGENCE view
	return <EmergenceScreen onReturn={handleReturnToWorlds} />;
}