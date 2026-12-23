import 'katex/dist/katex.min.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { ChristmasScene } from './components/ChristmasScene';
import './styles.css';
import './christmas.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /><ChristmasScene /></StrictMode>);
