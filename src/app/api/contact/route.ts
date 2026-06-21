import { NextResponse } from "next/server";
import { SITE } from "@/constants/site";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // In production, integrate with email service (Resend, SendGrid, etc.)
    console.log("Contact form submission:", {
      name,
      email,
      subject,
      message,
      to: SITE.email,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
