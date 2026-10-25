import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';
import type { ServerResponse } from 'http';

const target = process.env.AUCTION_SERVICE_URL || 'http://localhost:4002';

export const AUCTIONS_PATHS = ['/auctions'];

export const auctionsProxy = createProxyMiddleware({
  target,
  changeOrigin: true,
  pathFilter: (path) => AUCTIONS_PATHS.some((prefix) => path.startsWith(prefix)),
  on: {
    // Same fix as cars.ts: express.json() already drained the request
    // stream by the time this proxy runs, so write bodies must be
    // re-serialized onto the proxied request.
    proxyReq: fixRequestBody,
    error: (_err, _req, res) => {
      const response = res as ServerResponse;
      response.writeHead(502, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ error: 'auction-service is unavailable' }));
    },
  },
});
