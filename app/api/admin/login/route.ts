import { NextRequest, NextResponse } from "next/server";
import { isValidPassword, setAdminCookie } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { password } = await req.json();

  if (!isValidPassword(password)) {
    return NextResponse.json({ error: "Parolă greșită" }, { status: 401 });
  }

  setAdminCookie();
  return NextResponse.json({ ok: true });
}
