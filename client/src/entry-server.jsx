// Server-side render of the public site, so search engines get the page text in the
// first HTML response (the browser app then takes over). Built with `vite build --ssr`.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { AppProvider } from './context/AppContext.jsx';
import { InitialDataProvider } from './context/InitialData.jsx';
import App, { pageFile, preloadAll } from './App.jsx';
import { langOfPath } from './components/lang.js';
import { takeJsonLd } from './components/seo.js';

// JSON-LD gathered during the last render: [[id, data], ...]
export { takeJsonLd, pageFile };

// Pages are separate files; the server loads them all once and must await this before render().
export const ready = preloadAll();

export function render(url, data = {}) {
  takeJsonLd(); // start clean
  const lang = langOfPath(url.split('?')[0]);
  return renderToString(
    <StaticRouter location={url}>
      <InitialDataProvider data={data}>
        <AppProvider initialLang={lang}>
          <App />
        </AppProvider>
      </InitialDataProvider>
    </StaticRouter>
  );
}
