/* eslint-disable react-refresh/only-export-components */
// Used only at build time by scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppShell from './AppShell';

export { routes, getSeo, headTags, SITE } from './seo/site';
export { posts } from './data/blog';

export const render = (url) =>
    renderToString(
        <StaticRouter location={url}>
            <AppShell />
        </StaticRouter>,
    );
