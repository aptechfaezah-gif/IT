import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

const DEFAULT_TO_EMAIL = 'feazahaltaftahiri@gmail.com';
const DEFAULT_FROM_EMAIL = 'info@jarries.com';

function getPort(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, phone, company, service, budget, message } = body || {};

    if (!name || !email || !message) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;

    // Prefer SMTP (for domain emails like info@jarries.com). Fallback to Gmail if provided.
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = getPort(process.env.SMTP_PORT, 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpSecure =
      typeof process.env.SMTP_SECURE === 'string'
        ? process.env.SMTP_SECURE.toLowerCase() === 'true'
        : smtpPort === 465;

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;

    if (!toEmail) {
      return Response.json(
        {
          error: 'Email is not configured. Set CONTACT_TO_EMAIL in environment variables.',
        },
        { status: 500 }
      );
    }

    const transporter =
      smtpHost && smtpUser && smtpPass
        ? nodemailer.createTransport({
            host: smtpHost,
            port: smtpPort,
            secure: smtpSecure,
            auth: { user: smtpUser, pass: smtpPass },
          })
        : gmailUser && gmailPass
          ? nodemailer.createTransport({
              service: 'gmail',
              auth: { user: gmailUser, pass: gmailPass },
            })
          : null;

    if (!transporter) {
      return Response.json(
        {
          error:
            'Email is not configured. For domain email, set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (and optional SMTP_SECURE). Or set GMAIL_USER and GMAIL_APP_PASSWORD.',
        },
        { status: 500 }
      );
    }

    const subject = `Contact Form: ${name}${service ? ` — ${service}` : ''}`;
    const text = [
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : null,
      company ? `Company: ${company}` : null,
      service ? `Service: ${service}` : null,
      budget ? `Budget: ${budget}` : null,
      '',
      'Message:',
      message,
    ]
      .filter(Boolean)
      .join('\n');

    await transporter.sendMail({
      from: `"Website Contact" <${fromEmail}>`,
      to: toEmail,
      replyTo: email,
      subject,
      text,
    });

    return Response.json({ ok: true });
  } catch (e) {
    return Response.json({ error: 'Server error. Please try again.' }, { status: 500 });
  }
}

