import { NextResponse } from "next/server";
import { careerSchema } from "@/lib/validators";
import { deliverLead } from "@/lib/notify";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = careerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 422 },
    );
  }

  const { company, ...data } = parsed.data;
  if (company) return NextResponse.json({ ok: true });

  await deliverLead({
    subject: `Career application — ${data.role}`,
    replyTo: data.email,
    lines: [
      { label: "Name", value: data.name },
      { label: "Email", value: data.email },
      { label: "Phone", value: data.phone },
      { label: "Role", value: data.role },
      { label: "Experience", value: data.experience || "—" },
      { label: "Message", value: data.message || "—" },
    ],
  });

  return NextResponse.json({ ok: true });
}
