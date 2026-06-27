import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { deliverLead } from "@/lib/notify";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  const { company, consent, ...data } = parsed.data;
  // Honeypot tripped → pretend success, drop silently.
  if (company) return NextResponse.json({ ok: true });
  void consent;

  await deliverLead({
    subject: `New enquiry from ${data.name}`,
    replyTo: data.email,
    lines: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email },
      { label: "Phone", value: data.phone },
      { label: "Organization", value: data.organization || "—" },
      { label: "Property type", value: data.propertyType || "—" },
      { label: "Service of interest", value: data.service || "—" },
      { label: "Message", value: data.message },
    ],
  });

  return NextResponse.json({ ok: true });
}
