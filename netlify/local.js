import { loadEnv } from 'vite';

/** Serves /api/ask from the Netlify function while developing. The key is read from .env.local. */
export default function localAsk() {
    const attach = (server) => {
        process.env.GROQ_API_KEY ??= loadEnv(server.config.mode, server.config.root, 'GROQ_').GROQ_API_KEY;
        server.middlewares.use('/api/ask', async (req, res) => {
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            const { default: ask } = await import('./functions/ask.js');
            const response = await ask(new Request(`http://${req.headers.host}/api/ask`, {
                method: req.method,
                headers: { origin: req.headers.origin ?? '' },
                body: chunks.length ? Buffer.concat(chunks) : undefined,
            }));
            res.writeHead(response.status, Object.fromEntries(response.headers));
            res.end(await response.text());
        });
    };
    return { name: 'local-ask', configureServer: attach, configurePreviewServer: attach };
}
