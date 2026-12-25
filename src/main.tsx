import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import './styles/tokens.css';
import './styles/editorial.css';
import './styles/editions.css';
import './styles/editions-archive.css';
import './styles/editions-interactive.css';
import './styles/standalone-worlds.css';
import './styles/standalone-archive.css';

const container = document.getElementById('root');

if (container) {
  const tree = (
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );

  // Hydrate when prerendered HTML is present; otherwise mount cleanly in dev mode
  const hasPrerenderedMarkup =
    container.childElementCount > 0 && !container.innerHTML.includes('<!--app-html-->');

  if (hasPrerenderedMarkup) {
    hydrateRoot(container, tree);
  } else {
    createRoot(container).render(tree);
  }
}
