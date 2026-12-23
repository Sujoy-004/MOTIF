//
// MOTIF — Root entry point
// Single-page app with view state: 'worlds' | 'emergence'
// No router library — hand-crafted view state per D-01 / 02-RESEARCH.md
//

import './styles.css';

import { createRoot } from 'react-dom/client';
import App from './App';

const container = document.getElementById('root')!;
const root = createRoot(container);

root.render(<App />);