import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes/AppRoutes';
import './styles/global.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
);

const hasPrerenderedHtml =
  container.hasChildNodes() && !container.innerHTML.includes('<!--app-html-->');

if (hasPrerenderedHtml) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
