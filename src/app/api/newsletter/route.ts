import { NextResponse } from "next/server";
import { newsletterSchema } from "@/lib/validators";
import { deliverLead } from "@/lib/notify";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 422 });
  }

  const { email, company } = parsed.data;
  if (company) return NextResponse.json({ ok: true });

  await deliverLead({
    subject: "New newsletter subscriber",
    lines: [{ label: "Email", value: email }],
  });

  return NextResponse.json({ ok: true });
}
