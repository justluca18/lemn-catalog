import { NextRequest, NextResponse } from "next/server";
import { sendContactMessage } from "@/lib/email";

export async function POST(req: NextRequest) {
  const { name, email, message } = await req.json();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Completează toate câmpurile." }, { status: 400 });
  }

  const sent = await sendContactMessage({ name, email, message });

  if (!sent) {
    return NextResponse.json(
      { error: "Trimiterea nu e configurată încă (lipsește cheia de email). Sună-ne direct între timp." },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true });
}
