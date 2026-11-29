import { Connect, defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { processContactSubmission, ContactSubmissionInput } from './server/contactHandler';

declare const process: {
  cwd: () => string;
  env: Record<string, string | undefined>;
};

interface NodeIncomingRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
  on: (event: string, listener: (chunk?: unknown) => void) => void;
}

function attachContactMiddleware(
  middlewares: Connect.Server,
  env: Record<string, string>
) {
  const handler = (rawReq: Connect.IncomingMessage, res: {
    statusCode: number;
    setHeader: (name: string, value: string) => void;
    end: (chunk?: string) => void;
  }) => {
    const req = rawReq as unknown as NodeIncomingRequest;
    res.setHeader('Content-Type', 'application/json');

    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      res.statusCode = 405;
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
      return;
    }

    const chunks: string[] = [];
    let totalBytes = 0;

    req.on('data', (chunk?: unknown) => {
      const str = String(chunk ?? '');
      totalBytes += str.length;
      if (totalBytes > 16384) {
        res.statusCode = 413;
        res.end(JSON.stringify({ ok: false, error: 'Request payload is too large.' }));
        return;
      }
      chunks.push(str);
    });

    req.on('end', async () => {
      if (totalBytes > 16384) return;
      let payload: ContactSubmissionInput;
      try {
        const raw = chunks.join('');
        payload = raw ? (JSON.parse(raw) as ContactSubmissionInput) : {};
      } catch {
        res.statusCode = 400;
        res.end(JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }));
        return;
      }

      const forwarded = req.headers['x-forwarded-for'];
      const clientIp =
        typeof forwarded === 'string' && forwarded.length > 0
          ? forwarded.split(',')[0].trim()
          : req.socket?.remoteAddress ?? 'local';

      const result = await processContactSubmission(payload, clientIp, {
        resendApiKey: process.env.RESEND_API_KEY ?? env.RESEND_API_KEY,
        contactToEmail: process.env.CONTACT_TO_EMAIL ?? env.CONTACT_TO_EMAIL,
        contactFromEmail: process.env.CONTACT_FROM_EMAIL ?? env.CONTACT_FROM_EMAIL,
        testResendUrl: process.env.CONTACT_TEST_RESEND_URL ?? env.CONTACT_TEST_RESEND_URL,
      });

      if (result.headers) {
        for (const [key, value] of Object.entries(result.headers)) {
          res.setHeader(key, value);
        }
      }

      res.statusCode = result.status;
      res.end(JSON.stringify(result.body));
    });
  };

  middlewares.use('/api/contact', handler);
  middlewares.use('/Portfolio/api/contact', handler);
}

function contactApiPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    name: 'portfolio-contact-api',
    configureServer(server) {
      attachContactMiddleware(server.middlewares, env);
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares, env);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  base: process.env.VITE_BASE_PATH || '/Portfolio/',
  plugins: [react(), contactApiPlugin(mode)],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
}));
