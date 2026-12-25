import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { BrowserRouter } from 'react-router';

import { AppWithColorScheme } from "./components/AppWithColorScheme";
import './index.css';

const root = createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
    <StrictMode>
        <BrowserRouter>
            <AppWithColorScheme/>
        </BrowserRouter>
    </StrictMode>
);
