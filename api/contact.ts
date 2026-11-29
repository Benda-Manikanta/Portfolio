import { processContactSubmission, ContactSubmissionInput } from '../server/contactHandler';

interface ServerlessRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
  on?: (event: string, listener: (chunk: unknown) => void) => void;
}

interface ServerlessResponse {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

declare const process: {
  env: Record<string, string | undefined>;
};

async function readJsonBody(req: ServerlessRequest): Promise<ContactSubmissionInput> {
  if (req.body && typeof req.body === 'object') {
    return req.body as ContactSubmissionInput;
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body) as ContactSubmissionInput;
  }

  return await new Promise<ContactSubmissionInput>((resolve, reject) => {
    const chunks: string[] = [];
    let totalBytes = 0;
    if (!req.on) {
      resolve({});
      return;
    }

    req.on('data', (chunk: unknown) => {
      const str = String(chunk);
      totalBytes += str.length;
      if (totalBytes > 16384) {
        reject(new Error('Payload too large'));
        return;
      }
      chunks.push(str);
    });

    req.on('end', () => {
      try {
        const raw = chunks.join('');
        resolve(raw ? (JSON.parse(raw) as ContactSubmissionInput) : {});
      } catch (err) {
        reject(err);
      }
    });

    req.on('error', reject);
  });
}

function getClientIp(req: ServerlessRequest): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  if (Array.isArray(forwarded) && forwarded.length > 0) {
    return forwarded[0].split(',')[0].trim();
  }
  return req.socket?.remoteAddress ?? 'unknown';
}

export default async function handler(
  req: ServerlessRequest,
  res: ServerlessResponse
): Promise<void> {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed.' }));
    return;
  }

  let payload: ContactSubmissionInput;
  try {
    payload = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.end(JSON.stringify({ ok: false, error: 'Invalid request payload.' }));
    return;
  }

  const result = await processContactSubmission(payload, getClientIp(req), {
    resendApiKey: process.env.RESEND_API_KEY,
    contactToEmail: process.env.CONTACT_TO_EMAIL,
    contactFromEmail: process.env.CONTACT_FROM_EMAIL,
    testResendUrl: process.env.CONTACT_TEST_RESEND_URL,
  });

  if (result.headers) {
    for (const [key, value] of Object.entries(result.headers)) {
      res.setHeader(key, value);
    }
  }

  res.statusCode = result.status;
  res.end(JSON.stringify(result.body));
}
