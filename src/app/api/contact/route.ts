import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';
import { getContactEmailTemplate, getConfirmationEmailTemplate } from '@/lib/email-templates';
import { log, errorFields } from '@/lib/logger';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  const requestId = crypto.randomUUID();
  const start = Date.now();
  const done = (status: number, body: object, level: 'info' | 'warn' | 'error', msg: string, extra = {}) => {
    log(level, msg, { route: '/api/contact', requestId, status, ms: Date.now() - start, ...extra });
    return NextResponse.json(body, { status });
  };

  try {
    const resend = new Resend(process.env.RESEND_API_KEY); // built per request so `next build` works without the key
    const body = await request.json().catch(() => null);
    const { name, email, message } = body ?? {};

    if (!name || !email || !message || typeof name !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
      return done(400, { error: 'Name, email, and message are required' }, 'warn', 'contact validation failed');
    }
    if (!EMAIL_RE.test(email)) {
      return done(400, { error: 'Invalid email address' }, 'warn', 'contact invalid email');
    }

    const notification = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['renhotsai@gmail.com'],
      subject: `💼 New Contact Form Message from ${name.replace(/[\r\n]+/g, ' ')}`,
      html: getContactEmailTemplate({ name, email, message }),
    });
    if (notification.error) {
      return done(500, { error: 'Failed to send emails' }, 'error', 'resend notification failed', {
        resendError: notification.error, messageLength: message.length,
      });
    }

    // Owner already got the message; a failed confirmation must not make the visitor resubmit.
    const confirmation = await resend.emails.send({
      from: 'Jeremy Tsai <onboarding@resend.dev>',
      to: [email],
      subject: '✅ Message Received - Thank You for Contacting Me!',
      html: getConfirmationEmailTemplate({ name }),
    }).catch((error) => ({ error: errorFields(error) }));
    if (confirmation.error) {
      log('warn', 'resend confirmation failed', { route: '/api/contact', requestId, resendError: confirmation.error });
    }

    return done(200, { message: 'Emails sent successfully' }, 'info', 'contact sent', { messageLength: message.length });
  } catch (error) {
    return done(500, { error: 'Failed to send emails' }, 'error', 'contact unhandled error', errorFields(error));
  }
}
