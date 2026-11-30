/** Shared branded HTML email layouts for Brevo transactional mail. */

const ACCENT = '#12B76A';
const TEXT = '#111827';
const MUTED = '#6b7280';
const BORDER = '#e5e7eb';
const CARD_BG = '#f9fafb';

type Row = { label: string; value: string };

function rowsHtml(rows: Row[]): string {
  return rows
    .map(
      (row) => `
      <tr>
        <td style="padding:8px 0;vertical-align:top;width:120px;color:${MUTED};font-size:13px;font-weight:600;">
          ${row.label}
        </td>
        <td style="padding:8px 0;vertical-align:top;color:${TEXT};font-size:14px;line-height:1.5;white-space:pre-wrap;">
          ${row.value}
        </td>
      </tr>`,
    )
    .join('');
}

export function emailLayout(options: {
  siteName: string;
  title: string;
  intro?: string;
  rows?: Row[];
  bodyHtml?: string;
  footerNote?: string;
}): string {
  const { siteName, title, intro, rows = [], bodyHtml = '', footerNote } = options;

  return `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8" /><meta name="viewport" content="width=device-width,initial-scale=1" /></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:Arial,Helvetica,sans-serif;color:${TEXT};">
  <div style="max-width:600px;margin:24px auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${BORDER};">
    <div style="background:${ACCENT};padding:20px 24px;">
      <p style="margin:0;color:#ffffff;font-size:13px;letter-spacing:0.04em;text-transform:uppercase;opacity:0.9;">
        ${siteName}
      </p>
      <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;font-weight:700;line-height:1.3;">
        ${title}
      </h1>
    </div>
    <div style="padding:24px;">
      ${intro ? `<p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:${TEXT};">${intro}</p>` : ''}
      ${
        rows.length
          ? `<div style="background:${CARD_BG};border:1px solid ${BORDER};border-radius:10px;padding:16px 18px;margin:0 0 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                ${rowsHtml(rows)}
              </table>
            </div>`
          : ''
      }
      ${bodyHtml}
    </div>
    <div style="padding:14px 24px 20px;border-top:1px solid ${BORDER};background:#fafafa;">
      <p style="margin:0;font-size:12px;color:${MUTED};text-align:center;line-height:1.5;">
        ${footerNote || `Automated message from ${siteName}.`}
      </p>
    </div>
  </div>
</body>
</html>`;
}

export function meetingAdminEmail(opts: {
  siteName: string;
  senderName: string;
  name: string;
  email: string;
  message: string;
  when: string;
}) {
  return emailLayout({
    siteName: opts.siteName,
    title: 'New meeting scheduled',
    intro: 'Someone booked a meeting from your portfolio contact form.',
    rows: [
      { label: 'Name', value: opts.name },
      { label: 'Email', value: opts.email },
      { label: 'When', value: opts.when },
      { label: 'Message', value: opts.message },
    ],
  });
}

export function meetingUserEmail(opts: {
  siteName: string;
  senderName: string;
  name: string;
  message: string;
  when: string;
}) {
  return emailLayout({
    siteName: opts.siteName,
    title: 'Meeting confirmed',
    intro: `Hi ${opts.name}, thanks for reaching out. Your meeting request was received successfully.`,
    rows: [
      { label: 'When', value: opts.when },
      { label: 'Message', value: opts.message },
    ],
    bodyHtml: `<p style="margin:0;font-size:15px;line-height:1.6;">I will get back to you shortly.<br/><br/>Regards,<br/>${opts.senderName}</p>`,
  });
}

export function previewAdminEmail(opts: {
  siteName: string;
  projectTitle: string;
  projectId: string;
  projectDescription: string;
  name: string;
  email: string;
  phone: string;
  organization: string;
  message: string;
  imageHtml?: string;
}) {
  return emailLayout({
    siteName: opts.siteName,
    title: 'Private preview request',
    intro: 'A visitor requested credentials for a locked project preview.',
    rows: [
      { label: 'Project', value: `${opts.projectTitle} (ID: ${opts.projectId})` },
      { label: 'Description', value: opts.projectDescription },
      { label: 'Name', value: opts.name },
      { label: 'Email', value: opts.email },
      { label: 'Phone', value: opts.phone },
      { label: 'Organization', value: opts.organization },
      { label: 'Message', value: opts.message },
    ],
    bodyHtml: opts.imageHtml || '',
  });
}

export function previewUserEmail(opts: {
  siteName: string;
  senderName: string;
  name: string;
  projectTitle: string;
}) {
  return emailLayout({
    siteName: opts.siteName,
    title: 'Request received',
    intro: `Hi ${opts.name}, thanks for requesting access to <strong>${opts.projectTitle}</strong>.`,
    bodyHtml: `<p style="margin:0;font-size:15px;line-height:1.6;">I have received your request and will get back to you shortly with next steps.<br/><br/>Regards,<br/>${opts.senderName}</p>`,
  });
}

export function chatbotAdminEmail(opts: {
  siteName: string;
  email: string;
  subject: string;
  message: string;
  when: string;
}) {
  return emailLayout({
    siteName: opts.siteName,
    title: 'New portfolio inquiry',
    intro: 'A message was sent from the portfolio chatbot.',
    rows: [
      { label: 'From', value: opts.email },
      { label: 'Subject', value: opts.subject },
      { label: 'Date', value: opts.when },
      { label: 'Message', value: opts.message },
    ],
  });
}
