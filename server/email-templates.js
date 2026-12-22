const LOGO_SVG_URL = 'https://vorantir.com/images/logo.svg';
const LOGO_PNG_URL = 'https://vorantir.com/images/logo.png';

/** Escapes user-supplied strings for safe insertion into HTML text and attributes. */
export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeMultilineHtml(value) {
  return escapeHtml(value).replace(/\r?\n/g, '<br />');
}

function formatAttributionEntries(attribution) {
  if (!attribution || typeof attribution !== 'object') return [];
  const labels = {
    utm_source: 'UTM Source',
    utm_medium: 'UTM Medium',
    utm_campaign: 'UTM Campaign',
    utm_content: 'UTM Content',
    utm_term: 'UTM Term',
    landing_page: 'Landing Page',
    referrer: 'Referrer',
  };
  return Object.entries(attribution)
    .filter(([, val]) => typeof val === 'string' && val.trim().length > 0)
    .map(([key, val]) => ({ key, label: labels[key] || key, value: val.trim() }));
}

function renderEmailShell(innerHtml, footerText) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vorantir Intelligence</title>
</head>
<body style="margin:0;padding:0;background-color:#FAF9F6;color:#121212;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#FAF9F6;width:100%;margin:0;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;width:100%;background-color:#FFFFFF;border:1px solid #E8E5DF;border-radius:8px;">
          <tr>
            <td style="padding:36px 36px 28px 36px;border-bottom:1px solid #E8E5DF;">
              <picture>
                <source srcset="${LOGO_SVG_URL}" type="image/svg+xml" />
                <img src="${LOGO_PNG_URL}" alt="Vorantir Intelligence" height="34" style="display:block;height:34px;width:auto;border:0;" />
              </picture>
            </td>
          </tr>
          ${innerHtml}
          <tr>
            <td style="padding:24px 36px 32px 36px;border-top:1px solid #E8E5DF;background-color:#FAF9F6;border-bottom-left-radius:8px;border-bottom-right-radius:8px;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#737373;">${footerText}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function renderDetailRow(label, valueHtml) {
  return `<tr>
    <td style="padding:10px 0;border-bottom:1px solid #F0EDE6;vertical-align:top;width:36%;font-size:11px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;color:#737373;">
      ${escapeHtml(label)}
    </td>
    <td style="padding:10px 0 10px 16px;border-bottom:1px solid #F0EDE6;vertical-align:top;font-size:14px;line-height:1.5;color:#121212;word-break:break-word;">
      ${valueHtml}
    </td>
  </tr>`;
}

/** Internal notification email sent to INQUIRY_TO_EMAIL. */
export function buildInternalInquiryEmail(inquiry, submittedAt) {
  const subject = `New Intelligence Inquiry — ${inquiry.organisation}`;
  const attributionEntries = formatAttributionEntries(inquiry.attribution);

  const scopeText = inquiry.scope || 'Not specified';
  const attrTextLines = attributionEntries.map((entry) => `${entry.key}: ${entry.value}`);

  const text = [
    'NEW BUSINESS INQUIRY — Vorantir Intelligence',
    'An organisation has requested an investigation.',
    '',
    `Submitted (UTC): ${submittedAt}`,
    `Full name: ${inquiry.fullName}`,
    `Enterprise email: ${inquiry.email}`,
    `Organisation: ${inquiry.organisation}`,
    `Company domain: ${inquiry.domain}`,
    `Area of interest: ${inquiry.interest}`,
    '',
    'Investigation scope:',
    scopeText,
    '',
    ...(attrTextLines.length > 0 ? ['UTM & Attribution:', ...attrTextLines, ''] : []),
    `Submission reference: ${inquiry.submissionId}`,
  ].join('\n');

  const safeEmail = escapeHtml(inquiry.email);
  const replyHref = `mailto:${encodeURIComponent(inquiry.email)}?subject=${encodeURIComponent(`Re: Vorantir Intelligence Inquiry — ${inquiry.organisation}`)}`;

  const attributionBlock = attributionEntries.length > 0
    ? `<tr>
        <td style="padding:0 36px 28px 36px;">
          <p style="margin:0 0 12px 0;font-size:10px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#9E814D;">
            Attribution &amp; Source Context
          </p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
            ${attributionEntries.map((entry) => renderDetailRow(entry.label, escapeHtml(entry.value))).join('')}
          </table>
        </td>
      </tr>`
    : '';

  const innerHtml = `
    <tr>
      <td style="padding:32px 36px 24px 36px;">
        <p style="margin:0 0 10px 0;font-size:10px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#9E814D;">
          NEW BUSINESS INQUIRY
        </p>
        <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;font-weight:500;color:#121212;">
          An organisation has requested an investigation.
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:0 36px 28px 36px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
          ${renderDetailRow('Full Name', escapeHtml(inquiry.fullName))}
          ${renderDetailRow('Enterprise Email', `<a href="mailto:${safeEmail}" style="color:#121212;text-decoration:underline;">${safeEmail}</a>`)}
          ${renderDetailRow('Organisation', escapeHtml(inquiry.organisation))}
          ${renderDetailRow('Primary Domain', escapeHtml(inquiry.domain))}
          ${renderDetailRow('Area of Interest', escapeHtml(inquiry.interest))}
          ${renderDetailRow('Submitted (UTC)', escapeHtml(submittedAt))}
          ${renderDetailRow('Reference', `<span style="font-family:monospace;font-size:12px;color:#4A4A4A;">${escapeHtml(inquiry.submissionId)}</span>`)}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:0 36px 28px 36px;">
        <p style="margin:0 0 10px 0;font-size:10px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:#737373;">
          Investigation Scope
        </p>
        <div style="padding:16px 18px;background-color:#FAF9F6;border-left:3px solid #9E814D;border-radius:4px;font-size:14px;line-height:1.65;color:#121212;">
          ${escapeMultilineHtml(scopeText)}
        </div>
      </td>
    </tr>
    ${attributionBlock}
    <tr>
      <td style="padding:0 36px 36px 36px;">
        <a href="${replyHref}" style="display:inline-block;padding:13px 24px;background-color:#121212;color:#FFFFFF;text-decoration:none;font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;border-radius:6px;">
          Reply to ${escapeHtml(inquiry.fullName)}
        </a>
      </td>
    </tr>`;

  const html = renderEmailShell(
    innerHtml,
    'Internal inquiry notification generated by <a href="https://vorantir.com" style="color:#121212;text-decoration:underline;">vorantir.com</a>.'
  );

  return { subject, html, text };
}

/** Customer acknowledgement email sent to the prospect (best-effort, no internal telemetry). */
export function buildCustomerAcknowledgementEmail(inquiry) {
  const subject = 'Your Inquiry Has Been Received — Vorantir Intelligence';

  const text = [
    `Hello ${inquiry.fullName},`,
    '',
    'The investigation begins with evidence.',
    '',
    'Thank you for contacting Vorantir Intelligence. We confirm that your investigation inquiry has been received.',
    '',
    `Organisation: ${inquiry.organisation}`,
    `Primary domain: ${inquiry.domain}`,
    `Area of interest: ${inquiry.interest}`,
    `Submission reference: ${inquiry.submissionId}`,
    '',
    'Every investigation begins with a question. Our team will review your submission and determine the appropriate next steps.',
    '',
    'Vorantir Intelligence',
    'https://vorantir.com',
  ].join('\n');

  const innerHtml = `
    <tr>
      <td style="padding:32px 36px 20px 36px;">
        <p style="margin:0 0 10px 0;font-size:10px;font-weight:600;letter-spacing:0.18em;text-transform:uppercase;color:#9E814D;">
          INQUIRY CONFIRMATION
        </p>
        <h1 style="margin:0 0 18px 0;font-family:Georgia,'Times New Roman',serif;font-size:28px;line-height:1.2;font-weight:500;color:#121212;">
          The investigation begins with evidence.
        </h1>
        <p style="margin:0 0 14px 0;font-size:15px;line-height:1.65;color:#121212;">
          Hello ${escapeHtml(inquiry.fullName)},
        </p>
        <p style="margin:0;font-size:15px;line-height:1.65;color:#4A4A4A;">
          Thank you for contacting Vorantir Intelligence. We confirm that your inquiry has been successfully received and logged for review.
        </p>
      </td>
    </tr>
    <tr>
      <td style="padding:8px 36px 28px 36px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
          ${renderDetailRow('Organisation', escapeHtml(inquiry.organisation))}
          ${renderDetailRow('Primary Domain', escapeHtml(inquiry.domain))}
          ${renderDetailRow('Area of Interest', escapeHtml(inquiry.interest))}
          ${renderDetailRow('Submission Reference', `<span style="font-family:monospace;font-size:12px;color:#4A4A4A;">${escapeHtml(inquiry.submissionId)}</span>`)}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:0 36px 36px 36px;">
        <p style="margin:0 0 22px 0;font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:17px;line-height:1.55;color:#121212;">
          Every investigation begins with a question. Our team will review your submission and determine the appropriate next steps.
        </p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#121212;font-weight:600;">
          Vorantir Intelligence
        </p>
        <p style="margin:2px 0 0 0;font-size:13px;line-height:1.6;">
          <a href="https://vorantir.com" style="color:#9E814D;text-decoration:none;">https://vorantir.com</a>
        </p>
      </td>
    </tr>`;

  const html = renderEmailShell(
    innerHtml,
    'You are receiving this confirmation because an inquiry was submitted with this email address at <a href="https://vorantir.com" style="color:#121212;text-decoration:underline;">vorantir.com</a>.'
  );

  return { subject, html, text };
}
