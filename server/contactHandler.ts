export const LOCKED_RECIPIENT = 'manikanta.benda@portaiengineers.com';

export const ALLOWED_TOPICS = [
  'Business Collaboration',
  'Strategic Partnership',
  'Business Opportunity',
  'Engineering Services',
  'EPC Partnership',
  'Investor Enquiry',
  'PORT AI COPILOT Early Access',
  'Professional Networking',
  'General Enquiry',
] as const;

export interface ContactSubmissionInput {
  fullName?: unknown;
  email?: unknown;
  organization?: unknown;
  topic?: unknown;
  message?: unknown;
  companyWebsite?: unknown; // Honeypot field
}

export interface ContactRuntimeConfig {
  resendApiKey?: string;
  contactToEmail?: string;
  contactFromEmail?: string;
  testResendUrl?: string;
}

export interface ContactHandlerResponse {
  status: number;
  headers?: Record<string, string>;
  body: {
    ok: boolean;
    message?: string;
    error?: string;
    id?: string;
    timestamp?: string;
    fieldErrors?: Record<string, string>;
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function hasHeaderInjection(value: string): boolean {
  return /[\r\n]/.test(value);
}

function checkRateLimit(clientIp: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
  const key = clientIp || 'unknown';
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const existing = (rateLimitStore.get(key) ?? []).filter((ts) => ts > windowStart);

  if (existing.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = existing[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    rateLimitStore.set(key, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  rateLimitStore.set(key, existing);

  // Prune stale IP keys periodically
  if (rateLimitStore.size > 500) {
    for (const [ip, timestamps] of rateLimitStore.entries()) {
      if (timestamps.every((ts) => ts <= windowStart)) {
        rateLimitStore.delete(ip);
      }
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function resolveResendEndpoint(testResendUrl?: string): string {
  if (testResendUrl) {
    try {
      const parsed = new URL(testResendUrl);
      if (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost') {
        return testResendUrl;
      }
    } catch {
      // Ignore malformed test URL and fall back to official Resend endpoint
    }
  }
  return 'https://api.resend.com/emails';
}

export async function processContactSubmission(
  payload: ContactSubmissionInput,
  clientIp: string,
  config: ContactRuntimeConfig
): Promise<ContactHandlerResponse> {
  // 1. Rate limiting
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    console.warn('[contact] status=429 reason=rate_limited');
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSec) },
      body: {
        ok: false,
        error: `Too many requests. Please wait a few minutes or email ${LOCKED_RECIPIENT} directly.`,
      },
    };
  }

  // 2. Honeypot spam protection
  if (typeof payload.companyWebsite === 'string' && payload.companyWebsite.trim().length > 0) {
    console.warn('[contact] status=400 reason=honeypot_triggered');
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Unable to process your submission. Please try again.',
      },
    };
  }

  // 3. Server-side field validation
  const fullName = typeof payload.fullName === 'string' ? payload.fullName.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const organization =
    typeof payload.organization === 'string' ? payload.organization.trim() : '';
  const topic = typeof payload.topic === 'string' ? payload.topic.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  const fieldErrors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120 || hasHeaderInjection(fullName)) {
    fieldErrors.fullName = 'Please enter a valid full name (2–120 characters).';
  }
  if (
    email.length === 0 ||
    email.length > 254 ||
    hasHeaderInjection(email) ||
    !EMAIL_PATTERN.test(email)
  ) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  if (organization.length > 160 || hasHeaderInjection(organization)) {
    fieldErrors.organization = 'Organization name must be 160 characters or fewer.';
  }
  if (!(ALLOWED_TOPICS as readonly string[]).includes(topic)) {
    fieldErrors.topic = 'Please select a valid enquiry topic.';
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = 'Please enter a message between 10 and 4000 characters.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 400,
      body: {
        ok: false,
        error: 'Please check the highlighted form fields and try again.',
        fieldErrors,
      },
    };
  }

  // 4. Verify environment configuration and enforce strict recipient restriction
  const apiKey = config.resendApiKey?.trim();
  if (!apiKey) {
    console.warn('[contact] status=503 reason=missing_resend_api_key');
    return {
      status: 503,
      body: {
        ok: false,
        error: `Email delivery is not configured on this server yet. Please email ${LOCKED_RECIPIENT} directly.`,
      },
    };
  }

  const configuredTo = config.contactToEmail?.trim().toLowerCase();
  if (configuredTo && configuredTo !== LOCKED_RECIPIENT) {
    console.warn('[contact] status=500 reason=recipient_mismatch');
    return {
      status: 500,
      body: {
        ok: false,
        error: 'Contact recipient configuration mismatch. Please contact the site owner directly.',
      },
    };
  }

  const fromAddress =
    config.contactFromEmail?.trim() || 'Portfolio Enquiry <onboarding@resend.dev>';
  const submittedAtIso = new Date().toISOString();
  const submittedAtIst = new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  }).format(new Date());

  const subject = `[Portfolio Enquiry] - ${topic}`;
  const textBody = [
    `New portfolio enquiry received`,
    ``,
    `Full Name: ${fullName}`,
    `Email Address: ${email}`,
    organization ? `Organization: ${organization}` : null,
    `Topic: ${topic}`,
    `Submitted At: ${submittedAtIst} IST (${submittedAtIso})`,
    ``,
    `Message:`,
    message,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');

  const htmlBody = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0E1726; max-width: 600px; line-height: 1.6;">
      <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #6E6A63; margin-bottom: 16px;">
        Portfolio Enquiry
      </p>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
        <tr><td style="padding: 6px 0; color: #6E6A63; width: 140px;">Full Name</td><td style="padding: 6px 0;"><strong>${escapeHtml(fullName)}</strong></td></tr>
        <tr><td style="padding: 6px 0; color: #6E6A63;">Email Address</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        ${
          organization
            ? `<tr><td style="padding: 6px 0; color: #6E6A63;">Organization</td><td style="padding: 6px 0;">${escapeHtml(organization)}</td></tr>`
            : ''
        }
        <tr><td style="padding: 6px 0; color: #6E6A63;">Topic</td><td style="padding: 6px 0;">${escapeHtml(topic)}</td></tr>
        <tr><td style="padding: 6px 0; color: #6E6A63;">Timestamp</td><td style="padding: 6px 0;">${escapeHtml(submittedAtIst)} IST (${escapeHtml(submittedAtIso)})</td></tr>
      </table>
      <div style="border-top: 1px solid #E2DFD7; padding-top: 16px;">
        <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #6E6A63; margin-bottom: 8px;">Message</p>
        <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      </div>
    </div>
  `.trim();

  // 5. Send via Resend API
  try {
    const endpoint = resolveResendEndpoint(config.testResendUrl);
    const providerResponse = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [LOCKED_RECIPIENT],
        reply_to: email,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!providerResponse.ok) {
      console.error(`[contact] status=502 reason=provider_rejected code=${providerResponse.status}`);
      return {
        status: 502,
        body: {
          ok: false,
          error: `Unable to complete email delivery right now. Please try again shortly or write directly to ${LOCKED_RECIPIENT}.`,
        },
      };
    }

    const providerData = (await providerResponse.json()) as { id?: string };
    if (!providerData?.id) {
      console.error('[contact] status=502 reason=missing_provider_id');
      return {
        status: 502,
        body: {
          ok: false,
          error: `Email delivery could not be verified by the mail provider. Please email ${LOCKED_RECIPIENT} directly.`,
        },
      };
    }

    console.info('[contact] status=200 delivered=true');
    return {
      status: 200,
      body: {
        ok: true,
        id: providerData.id,
        timestamp: submittedAtIso,
        message: `Your note has been delivered to ${LOCKED_RECIPIENT}.`,
      },
    };
  } catch {
    console.error('[contact] status=502 reason=provider_network_error');
    return {
      status: 502,
      body: {
        ok: false,
        error: `Network error while contacting the email provider. Please email ${LOCKED_RECIPIENT} directly.`,
      },
    };
  }
}
