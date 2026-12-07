import { sendEmail } from "@/utils/resend/send";
import { escapeHtml } from "@/utils/escape-html";
import { DISPLAY_TIME_ZONE } from "@/utils/timezone";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://willowtherapy.ca";

// The founder's personal welcome. It comes from the Willow mailbox people can
// actually reply to (info@willowtherapy.ca), not the no-reply sending address.
// Constants, not env: the address has to be on the verified sending domain.
const WELCOME_FROM = "Willow Practice Management <info@willowtherapy.ca>";
const WELCOME_REPLY_TO = "info@willowtherapy.ca";
const VIDEO_URL = "https://youtu.be/Q24TSIUFaZg";
const WALKTHROUGH_URL = "https://tempo.sulosystems.com/sulo-systems?service=application-walkthrough";

const FONT = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";

function firstName(fullName: string): string {
  // Names are typed by the user and end up in a subject line, so keep only
  // letters, marks, spaces and a few name punctuation marks.
  const cleaned = fullName
    .replace(/[^\p{L}\p{M} .'-]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned.split(" ")[0] ?? "";
}

function formatTrialEnd(trialEndsAt: string | null): string | null {
  if (!trialEndsAt) return null;
  const d = new Date(trialEndsAt);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", {
    timeZone: DISPLAY_TIME_ZONE,
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function step(n: number, last: boolean, body: string): string {
  const pad = last ? "0" : "14px";
  return `<tr>
    <td width="36" valign="top" style="padding:2px 0 ${pad} 0;"><div style="width:26px;height:26px;border-radius:13px;background:#4f9e8c;color:#ffffff;text-align:center;line-height:26px;font-size:14px;font-weight:700;font-family:${FONT};">${n}</div></td>
    <td valign="top" style="padding:0 0 ${pad} 0;font-family:${FONT};font-size:15.5px;line-height:1.55;color:#1f2b28;">${body}</td>
  </tr>`;
}

export function buildWelcomeEmail(details: {
  ownerFullName: string;
  practiceName: string;
  trialEndsAt: string | null;
}): { subject: string; html: string } {
  const first = firstName(details.ownerFullName);
  const practice = escapeHtml(details.practiceName.trim() || "your practice");
  const trialEnd = formatTrialEnd(details.trialEndsAt);

  const subject = first
    ? `Welcome to Willow, ${first} (and a walkthrough, if you would like one)`
    : "Welcome to Willow (and a walkthrough, if you would like one)";

  const trialLine = trialEnd
    ? `Your free trial runs until <strong>${escapeHtml(trialEnd)}</strong>, with no credit card needed, so there is plenty of time to try it with your real week.`
    : `Your free trial has started, with no credit card needed, so there is plenty of time to try it with your real week.`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Welcome to Willow</title></head>
<body style="margin:0;padding:0;background:#f4f7f6;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:#f4f7f6;">Welcome to Willow. It takes 10 minutes to start, and I'm happy to walk you through it.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f7f6;"><tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #dfe9e6;">
  <tr><td style="background:#e7f3ef;padding:26px 32px;border-bottom:1px solid #d3e6e0;">
    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
      <td style="vertical-align:middle;padding-right:12px;"><img src="${SITE_URL}/icons/icon-192.png" width="40" height="40" alt="Willow" style="display:block;border-radius:10px;border:0;"></td>
      <td style="vertical-align:middle;font-family:${FONT};font-size:22px;font-weight:700;color:#2e6e5f;letter-spacing:-0.01em;">Willow</td>
    </tr></table>
  </td></tr>
  <tr><td style="padding:32px 32px 8px 32px;font-family:${FONT};color:#1f2b28;font-size:16px;line-height:1.6;">
    <h1 style="margin:0 0 16px 0;font-size:26px;line-height:1.25;font-weight:700;color:#1f2b28;letter-spacing:-0.015em;">${first ? `Welcome to Willow, ${escapeHtml(first)}.` : "Welcome to Willow."}</h1>
    <p style="margin:0 0 16px 0;">Thank you for choosing Willow for <strong>${practice}</strong>. I'm Sadeed, part of the team that built it, and I'm glad you're here.</p>
    <p style="margin:0 0 16px 0;">${trialLine}</p>
    <p style="margin:0 0 22px 0;">Want a quick look at what Willow can do first? <a href="${VIDEO_URL}" style="color:#2e6e5f;font-weight:700;text-decoration:underline;">Watch the 2 minute &ldquo;What is Willow?&rdquo; video</a>.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 26px 0;"><tr><td style="background:#e7f3ef;border:1px solid #cfe5de;border-radius:12px;padding:18px 20px;font-family:${FONT};font-size:16px;line-height:1.55;color:#1f2b28;"><strong style="color:#2e6e5f;">I'd be happy to give you a quick walkthrough.</strong><br>Fifteen minutes on a call or video, whenever suits you. I can also help you get your client list in if you're coming from another system. <a href="${WALKTHROUGH_URL}" style="color:#2e6e5f;font-weight:700;text-decoration:underline;">Book a walkthrough time here</a>, or just reply to this email.</td></tr></table>
    <h2 style="margin:0 0 12px 0;font-size:18px;line-height:1.3;font-weight:700;color:#2e6e5f;">It takes 10 minutes to start</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px 0;">
      ${step(1, false, "<strong>Add a client.</strong> Open <em>Clients</em> and add one person, even a test one, to see how a record looks.")}
      ${step(2, false, "<strong>Set your weekly hours.</strong> Your calendar and online booking both use them, so it's worth doing early.")}
      ${step(3, false, "<strong>Book a session.</strong> Pick a client and a time on the calendar. Telehealth sessions get their own video room automatically.")}
      ${step(4, true, "<strong>Try a note and an invoice.</strong> Write a SOAP note, sign it, then send an invoice that a client can pay by card.")}
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 28px 0;"><tr><td style="background:#4f9e8c;border-radius:10px;"><a href="${SITE_URL}/login" style="display:inline-block;padding:14px 26px;font-family:${FONT};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;">Open Willow</a></td></tr></table>
    <p style="margin:0 0 16px 0;">A few things worth knowing: your clients' health records are stored in a Canadian database, each practice's data is kept separate from every other practice, and Willow never sells client data. Pricing after the trial is flat, with every feature included and no session caps.</p>
    <p style="margin:0 0 8px 0;">If anything is confusing or missing, tell me. I read every reply myself, and your feedback shapes what I build next.</p>
    <p style="margin:24px 0 4px 0;">Warmly,</p>
    <p style="margin:0 0 4px 0;font-weight:700;">Sadeed Bari</p>
    <p style="margin:0 0 28px 0;font-size:14px;color:#5b6b66;">Founder, Willow &middot; Sulo Systems Inc., Toronto</p>
  </td></tr>
  <tr><td style="padding:20px 32px;background:#fafcfb;border-top:1px solid #e6eeeb;font-family:${FONT};font-size:12.5px;line-height:1.5;color:#7a8a85;text-align:center;">You're receiving this because you created a Willow account for ${practice}.<br><a href="${SITE_URL}" style="color:#2e6e5f;text-decoration:underline;">willowtherapy.ca</a> &nbsp;&middot;&nbsp; <a href="${SITE_URL}/privacy" style="color:#2e6e5f;text-decoration:underline;">Privacy</a></td></tr>
</table>
</td></tr></table>
</body></html>`;

  return { subject, html };
}

// Sent once, the moment a practice is created (see onboarding/actions.ts). One
// message to the owner, so there is nothing to unsubscribe from; replies land
// in the info@willowtherapy.ca inbox. Never throws: sendEmail swallows errors.
export async function sendWelcomeEmail(details: {
  ownerEmail: string;
  ownerFullName: string;
  practiceName: string;
  trialEndsAt: string | null;
}) {
  const { subject, html } = buildWelcomeEmail(details);
  return sendEmail({
    to: details.ownerEmail,
    from: WELCOME_FROM,
    replyTo: WELCOME_REPLY_TO,
    subject,
    html,
  });
}
