import { NextRequest, NextResponse } from "next/server";
import { WEB3FORMS_ACCESS_KEY } from "@/lib/site";

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.fullName || body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const company = String(body.company || "Not provided").trim();
    const whatToAutomate = String(
      body.whatToAutomate || body.projectType || "Other"
    ).trim();
    const message = String(body.description || body.message || "").trim();
    const source = String(body.source || "Website Enquiry").trim();

    if (!name || !email) {
      return NextResponse.json(
        { success: false, error: "Name and email are required." },
        { status: 400 }
      );
    }

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New ZNX Labs Lead: ${name} | ${whatToAutomate}`,
        from_name: "ZNX Labs Website",
        replyto: email,
        name,
        email,
        phone: phone || "Not provided",
        company,
        "What To Automate": whatToAutomate,
        source,
        message: message || `Free Automation Audit request for ${whatToAutomate}.`,
      }),
    });

    const data = (await res.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!res.ok || !data?.success) {
      return NextResponse.json(
        {
          success: false,
          error: data?.message || "Unable to deliver enquiry right now.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      referenceId: `ZNX-${Date.now().toString(36).toUpperCase()}`,
      message: data.message || "Enquiry submitted successfully.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
