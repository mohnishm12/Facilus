import { siteConfig } from "./site";

interface DeliverArgs {
  subject: string;
  lines: { label: string; value: string }[];
  replyTo?: string;
}

/**
 * Deliver a captured lead by email via Resend when configured.
 * Without RESEND_API_KEY the lead is logged server-side and the request
 * still succeeds, so the form is always functional. Set RESEND_API_KEY
 * (and optionally LEAD_INBOX / RESEND_FROM) in the environment to enable
 * real email delivery.
 */
export async function deliverLead({
  subject,
  lines,
  replyTo,
}: DeliverArgs): Promise<{ delivered: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_INBOX || siteConfig.contact.email;
  const from = process.env.RESEND_FROM || "Facilus Website <onboarding@resend.dev>";

  const text = lines.map((l) => `${l.label}: ${l.value}`).join("\n");
  const html = `<div style="font-family:system-ui,sans-serif;line-height:1.6">
    <h2 style="color:#163a2e;margin:0 0 12px">${subject}</h2>
    <table style="border-collapse:collapse">
      ${lines
        .map(
          (l) =>
            `<tr><td style="padding:4px 16px 4px 0;color:#6f6c61;vertical-align:top"><strong>${l.label}</strong></td><td style="padding:4px 0;color:#20241f">${escapeHtml(
              l.value,
            )}</td></tr>`,
        )
        .join("")}
    </table>
  </div>`;

  if (!apiKey) {
    console.info(`[lead:${subject}]\n${text}`);
    return { delivered: false };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    return { delivered: res.ok };
  } catch (err) {
    console.error("[lead] delivery failed", err);
    return { delivered: false };
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
