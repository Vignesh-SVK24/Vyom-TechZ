import { NextResponse } from "next/server";

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const skills = String(formData.get("skills") ?? "").trim();
    const experience = String(formData.get("experience") ?? "").trim();
    const portfolio = String(formData.get("portfolio") ?? "").trim();
    const linkedin = String(formData.get("linkedin") ?? "").trim();
    const note = String(formData.get("note") ?? "").trim();
    const honeypot = String(formData.get("website") ?? "").trim();
    const resume = formData.get("resume");

    if (honeypot.length > 0) {
      return NextResponse.json(
        { error: "Spam check triggered." },
        { status: 400 }
      );
    }

    if (
      name.length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      phone.length < 7 ||
      position.length < 2 ||
      skills.length < 2 ||
      note.length < 10
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields with valid information." },
        { status: 400 }
      );
    }

    if (resume instanceof File && resume.size > 0) {
      const lower = resume.name.toLowerCase();
      const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!validExt) {
        return NextResponse.json(
          { error: "Resume must be a PDF, DOC, or DOCX file." },
          { status: 400 }
        );
      }
      if (resume.size > MAX_FILE_BYTES) {
        return NextResponse.json(
          { error: "Resume file size must be 5 MB or less." },
          { status: 400 }
        );
      }
    }

    const webhookUrl = process.env.CAREERS_WEBHOOK_URL;
    if (!webhookUrl) {
      return NextResponse.json(
        {
          delivered: false,
          unconfigured: true,
          message:
            "Automated application intake is not configured yet on this server. Please send your profile and resume directly via email.",
        },
        { status: 503 }
      );
    }

    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        source: "vyom-careers",
        name,
        email,
        phone,
        position,
        skills,
        experience,
        portfolio,
        linkedin,
        note,
        resumeName: resume instanceof File ? resume.name : "",
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        { error: "Unable to submit application right now." },
        { status: 502 }
      );
    }

    return NextResponse.json({ delivered: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid form submission." },
      { status: 400 }
    );
  }
}
