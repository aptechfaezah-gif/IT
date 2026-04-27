import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, service, message } = body || {};

    if (!firstName || !lastName || !email || !service || !message) {
      return Response.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const toEmail = process.env.QUOTE_TO_EMAIL || gmailUser;

    if (!gmailUser || !gmailPass || !toEmail) {
      return Response.json(
        {
          error:
            'Email is not configured. Set GMAIL_USER, GMAIL_APP_PASSWORD, and QUOTE_TO_EMAIL in environment variables.',
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: gmailUser, pass: gmailPass },
    });

    const subject = `Quote Request: ${service}`;
    const text = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Service: ${service}`,
      '',
      'Message:',
      message,
    ].join('\n');

    await transporter.sendMail({
      from: `"Quote Request" <${gmailUser}>`,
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

