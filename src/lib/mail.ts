import 'server-only'

import nodemailer, { type Transporter } from 'nodemailer'

import { isProduction } from '@/content/site'

let transporter: Transporter | null = null

function getTransporter(): Transporter | null {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD } = process.env
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASSWORD) return null
  if (!transporter) {
    const port = Number(SMTP_PORT || 587)
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      // Refuse to send unencrypted (brief: protected delivery)
      requireTLS: port !== 465,
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
    })
  }
  return transporter
}

export type MailResult = { ok: true } | { ok: false; reason: 'not-configured' | 'send-failed' }

/**
 * Sends a plain-text notification to DELISON. Nothing is stored on the server.
 * In development without SMTP the message is printed to the dev console instead.
 */
export async function sendNotification(
  subject: string,
  text: string,
  replyTo?: string,
  kind: 'request' | 'application' = 'request',
): Promise<MailResult> {
  const t = getTransporter()
  // Applications may go to a separate (HR) inbox; falls back to the general request inbox
  const to =
    kind === 'application'
      ? process.env.MAIL_TO_APPLICATIONS || process.env.MAIL_TO_REQUESTS
      : process.env.MAIL_TO_REQUESTS
  const from = process.env.MAIL_FROM

  if (!t || !to || !from) {
    if (!isProduction && process.env.NODE_ENV !== 'production') {
      console.info(
        `\n[dev] E-Mail wäre versendet worden (SMTP nicht eingerichtet)\nBetreff: ${subject}\n${text}\n`,
      )
      return { ok: true }
    }
    console.error('[mail] SMTP not configured – submission rejected')
    return { ok: false, reason: 'not-configured' }
  }

  try {
    await t.sendMail({ from, to, subject, text, replyTo })
    return { ok: true }
  } catch (err) {
    // Log only the error type – never the form content (brief: no form data in logs)
    console.error('[mail] send failed:', err instanceof Error ? err.name : 'unknown')
    return { ok: false, reason: 'send-failed' }
  }
}
