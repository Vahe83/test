import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import RiskHeatmap from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RiskHeatmap />
  </StrictMode>
);
