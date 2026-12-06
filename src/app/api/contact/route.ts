import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      email,
      phone,
      company,
      service,
      budget,
      timeline,
      message,
      website,
    } = body ?? {};

    // Honeypot spam check
    if (typeof website === "string" && website.trim().length > 0) {
      return NextResponse.json(
        { error: "Spam check triggered." },
        { status: 400 }
      );
    }

    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof phone !== "string" ||
      phone.trim().length < 7 ||
      typeof service !== "string" ||
      service.trim().length < 2 ||
      typeof message !== "string" ||
      message.trim().length < 10
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid information." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          delivered: false,
          unconfigured: true,
          message:
            "Automated email/webhook delivery is not configured yet on this server. Please send your inquiry directly via your email client below.",
        },
        { status: 503 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "vyom-contact",
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company: typeof company === "string" ? company.trim() : "",
        service: service.trim(),
        budget: typeof budget === "string" ? budget.trim() : "",
        timeline: typeof timeline === "string" ? timeline.trim() : "",
        message: message.trim(),
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Unable to deliver inquiry right now. Please try email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ delivered: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
