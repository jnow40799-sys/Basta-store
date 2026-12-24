import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";

export const runtime = "nodejs";

export async function POST(req) {
  try {
    const expected = process.env.ADMIN_SETUP_KEY;
    if (!expected) return NextResponse.json({ error: "ایڈمن کی ابھی سرور پر سیٹ نہیں ہے۔" }, { status: 503 });
    const body = await req.json();
    const supplied = typeof body.key === "string" ? body.key : "";
    const a = Buffer.from(supplied);
    const b = Buffer.from(expected);
    const valid = a.length === b.length && timingSafeEqual(a, b);
    if (!valid) return NextResponse.json({ error: "ایڈمن کی درست نہیں ہے۔ دوبارہ چیک کریں۔" }, { status: 401 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "تصدیق نہیں ہو سکی۔ دوبارہ کوشش کریں۔" }, { status: 400 });
  }
}
