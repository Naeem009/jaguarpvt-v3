import { NextResponse } from "next/server";

// PLACEHOLDER: this only logs the submission server-side.
// Wire up a real email service (Resend, SendGrid, Postmark, etc.)
// or forward to a CRM before launch.
export async function POST(request: Request) {
  const body = await request.json();
  console.log("Contact form submission:", body);
  return NextResponse.json({ ok: true });
}
