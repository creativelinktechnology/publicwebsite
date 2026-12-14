// Runs the api/ functions on this computer, the way Vercel does in production.
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';

export const apiMiddleware = (apiDir) => async (req, res, next) => {
    const name = /^\/api\/([a-z]+)(?:\?|$)/.exec(req.url)?.[1];
    if (!name) return next();
    try {
        let raw = '';
        for await (const chunk of req) raw += chunk;
        req.body = raw ? JSON.parse(raw) : {};
        res.status = (code) => Object.assign(res, { statusCode: code });
        res.json = (data) => {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
        };
        const { default: handler } = await import(pathToFileURL(join(apiDir, `${name}.js`)).href);
        await handler(req, res);
    } catch (error) {
        console.error(error);
        res.statusCode = 500;
        res.end();
    }
};
