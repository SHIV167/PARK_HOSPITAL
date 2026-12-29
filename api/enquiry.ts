import type { IncomingMessage, ServerResponse } from 'http';
import nodemailer from 'nodemailer';

const clean = (value: unknown) => String(value ?? '').trim().slice(0, 4000);
const escapeHtml = (value: string) =>
  value.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char] || char));

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.end(JSON.stringify({ message: 'Method not allowed' }));
    return;
  }

  try {
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = JSON.parse(Buffer.concat(chunks).toString() || '{}') as Record<string, unknown>;

    const name = clean(body.name);
    const phone = clean(body.phone);
    const email = clean(body.email);
    const source = clean(body.source || 'Website enquiry');
    if (!name || !phone) {
      res.statusCode = 400;
      res.end(JSON.stringify({ message: 'Name and mobile number are required.' }));
      return;
    }

    const host = process.env.SMTP_HOST;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    if (!host || !user || !pass) {
      res.statusCode = 503;
      res.end(JSON.stringify({ message: 'Email delivery is not configured yet. Please call +91 99166 99166.' }));
      return;
    }

    const transport = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: { user, pass },
    });
    const details = Object.entries(body)
      .filter(([key]) => key !== 'source')
      .map(
        ([key, value]) =>
          `<tr><th style="text-align:left;padding:8px;border:1px solid #ddd">${escapeHtml(key)}</th><td style="padding:8px;border:1px solid #ddd">${escapeHtml(clean(value))}</td></tr>`,
      )
      .join('');
    await transport.sendMail({
      from: process.env.SMTP_FROM || user,
      to: process.env.ENQUIRY_TO || 'info@parkhospital.in',
      replyTo: email || undefined,
      subject: `${source}: ${name}`,
      html: `<h2>${escapeHtml(source)}</h2><table style="border-collapse:collapse">${details}</table>`,
    });
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Thank you. Our care coordinator will contact you shortly.' }));
  } catch {
    res.statusCode = 500;
    res.end(JSON.stringify({ message: 'We could not send your request. Please try again or call +91 99166 99166.' }));
  }
}
