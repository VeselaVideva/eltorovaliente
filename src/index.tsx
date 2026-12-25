import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { AppWithColorScheme } from "./components/AppWithColorScheme";

const root = createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
    <StrictMode>
        <AppWithColorScheme/>
    </StrictMode>
);
