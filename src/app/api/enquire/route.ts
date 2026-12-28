import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { Resend } from "resend";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/site";

const DEFAULT_FROM_EMAIL = "ZNX Labs <onboarding@resend.dev>";
const DEFAULT_TO_EMAIL = "znxlabs@gmail.com";

interface EnquiryPayload {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  projectType?: string;
  category?: string;
  budget?: string;
  description?: string;
  source?: string;
  _hp_company_url?: string; // Honeypot spam trap
}

interface EnquiryRecord {
  referenceId: string;
  timestamp: string;
  source: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  budget: string;
  description: string;
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function resolveEnvVar(name: "RESEND_API_KEY" | "RESEND_FROM_EMAIL" | "RESEND_TO_EMAIL" | "ENQUIRY_WEBHOOK_URL"): Promise<string | undefined> {
  if (process.env[name]) {
    return process.env[name];
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    const value = (env as unknown as Record<string, string | undefined>)[name];
    return typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
  } catch {
    return undefined;
  }
}

function buildEnquiryHtml(record: EnquiryRecord): string {
  const rows: Array<[string, string]> = [
    ["Reference ID", record.referenceId],
    ["Form Source", record.source],
    ["Full Name", record.fullName],
    ["Email", record.email],
    ["Phone", record.phone],
    ["Brand / Store", record.company],
    ["Service Interest", record.projectType],
    ["Budget", record.budget],
    ["Submitted At (UTC)", record.timestamp],
  ];

  const tableRowsHtml = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding: 10px 14px; border-bottom: 1px solid #ece7e4; font-size: 13px; color: #66585e; font-weight: 600; width: 165px; vertical-align: top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding: 10px 14px; border-bottom: 1px solid #ece7e4; font-size: 14px; color: #191316; vertical-align: top;">
            ${
              label === "Email"
                ? `<a href="mailto:${escapeHtml(value)}" style="color: #492332; text-decoration: underline;">${escapeHtml(value)}</a>`
                : escapeHtml(value)
            }
          </td>
        </tr>
      `
    )
    .join("");

  const safeDescription = escapeHtml(record.description).replace(/\n/g, "<br />");

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f6f3f1; padding: 32px 16px; color: #191316;">
      <div style="max-width: 620px; margin: 0 auto; background-color: #ffffff; border: 1px solid #e7e0dc; border-radius: 14px; overflow: hidden;">
        <div style="background-color: #492332; padding: 22px 24px; color: #f6f0eb;">
          <div style="font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; opacity: 0.85; margin-bottom: 6px;">
            ZNX Labs &bull; New Automation Audit Request
          </div>
          <h1 style="margin: 0; font-size: 20px; line-height: 1.3; font-weight: 700;">
            ${escapeHtml(record.fullName)} &mdash; ${escapeHtml(record.projectType)}
          </h1>
        </div>

        <div style="padding: 20px 24px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            ${tableRowsHtml}
          </table>

          <div style="background-color: #faf8f7; border: 1px solid #ece7e4; border-radius: 10px; padding: 16px;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #66585e; font-weight: 700; margin-bottom: 8px;">
              Project Details / Brief
            </div>
            <div style="font-size: 14px; line-height: 1.6; color: #191316;">
              ${safeDescription}
            </div>
          </div>

          <p style="margin: 20px 0 0; font-size: 12px; color: #7a6c72;">
            Reply directly to this email to respond to ${escapeHtml(record.fullName)} (${escapeHtml(record.email)}).
          </p>
        </div>
      </div>
    </div>
  `.trim();
}

function buildEnquiryText(record: EnquiryRecord): string {
  return [
    `New ZNX Labs Website Enquiry (${record.referenceId})`,
    `Form Source: ${record.source}`,
    `Full Name: ${record.fullName}`,
    `Email: ${record.email}`,
    `Phone: ${record.phone}`,
    `Brand / Store: ${record.company}`,
    `Service Interest: ${record.projectType}`,
    `Budget: ${record.budget}`,
    `Submitted At (UTC): ${record.timestamp}`,
    "",
    "Project Details / Brief:",
    record.description,
  ].join("\n");
}

export async function POST(request: NextRequest) {
  try {
    const body: EnquiryPayload = await request.json();

    // 1. Spam Honeypot Check
    if (body._hp_company_url && body._hp_company_url.trim().length > 0) {
      return NextResponse.json(
        { success: false, error: "Automated submission rejected." },
        { status: 400 }
      );
    }

    const errors: Record<string, string> = {};

    // 2. Validate Full Name
    if (!body.fullName || body.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }

    // 3. Validate Work Email
    if (!body.email || !isValidEmail(body.email.trim())) {
      errors.email = "Please provide a valid work email address.";
    }

    // 4. Company Name (default to Direct Inquiry if omitted)
    const company = body.company?.trim() || "Direct Website Inquiry";

    // 5. Project Type / Category
    const selectedType = body.projectType?.trim() || body.category?.trim() || "General Enquiry";

    // 6. Description (default if omitted for rapid forms)
    const description =
      body.description && body.description.trim().length >= 5
        ? body.description.trim()
        : `Rapid consultation request regarding ${selectedType}. ${body.phone ? `Callback requested at ${body.phone.trim()}` : ""}`;

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Please review the highlighted fields.",
          details: errors,
        },
        { status: 422 }
      );
    }

    // Cleaned sanitized payload
    const timestamp = new Date().toISOString();
    const referenceId = `ZNX-${Date.now().toString(36).toUpperCase()}-${Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase()}`;

    const record: EnquiryRecord = {
      referenceId,
      timestamp,
      source: body.source?.trim() || "Website Contact Form",
      fullName: body.fullName.trim(),
      email: body.email.trim().toLowerCase(),
      phone: body.phone?.trim() || "Not provided",
      company,
      projectType: selectedType,
      budget: body.budget?.trim() || "Not specified",
      description,
    };

    // 7. Send Lead Email via Resend
    const resendApiKey = await resolveEnvVar("RESEND_API_KEY");
    if (!resendApiKey) {
      console.error("[ZNX Labs] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          success: false,
          error:
            `Email service is not configured yet. Please reach out directly at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`,
        },
        { status: 500 }
      );
    }

    const fromEmail = (await resolveEnvVar("RESEND_FROM_EMAIL")) || DEFAULT_FROM_EMAIL;
    const toEmail = (await resolveEnvVar("RESEND_TO_EMAIL")) || DEFAULT_TO_EMAIL;
    const resend = new Resend(resendApiKey);

    const { data: emailData, error: emailError } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: record.email,
      subject: `New Automation Audit Enquiry: ${record.fullName} (${record.company}) [${referenceId}]`,
      html: buildEnquiryHtml(record),
      text: buildEnquiryText(record),
    });

    if (emailError) {
      console.error("[ZNX Labs] Resend API error:", emailError);
      return NextResponse.json(
        {
          success: false,
          error:
            `Unable to deliver your enquiry right now. Please try again or email us directly at ${CONTACT_EMAIL} or call ${CONTACT_PHONE}.`,
        },
        { status: 502 }
      );
    }

    // 8. Local JSON backup in Node/dev environments (silently skipped on read-only Worker FS)
    if (process.env.NODE_ENV === "development") {
      try {
        const dataDir = path.join(process.cwd(), "data");
        const filePath = path.join(dataDir, "enquiries.json");
        await fs.mkdir(dataDir, { recursive: true });
        let existing: unknown[] = [];
        try {
          const fileContent = await fs.readFile(filePath, "utf-8");
          existing = JSON.parse(fileContent);
        } catch {
          existing = [];
        }
        existing.push(record);
        await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
      } catch {
        // Non-fatal in local/serverless runtimes
      }
    }

    // 9. Optional Webhook Notification Integration (if configured)
    const webhookUrl = await resolveEnvVar("ENQUIRY_WEBHOOK_URL");
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "new_project_enquiry",
            emailId: emailData?.id,
            ...record,
          }),
        });
      } catch (webhookError) {
        console.error("[ZNX Labs] Webhook dispatch error:", webhookError);
      }
    }

    console.log(
      `[ZNX Labs Enquiry Emailed] Ref: ${referenceId} ResendID: ${emailData?.id ?? "unknown"} From: ${record.email}`
    );

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message:
          "Thank you for contacting ZNX Labs. Your automation audit inquiry has been received, and our team will reach out within 1 business day.",
        data: {
          referenceId,
          timestamp,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[ZNX Labs] Enquiry handler error:", error);
    return NextResponse.json(
      {
        success: false,
        error:
          `An unexpected server error occurred while processing your enquiry. Please try again or contact us directly at ${CONTACT_EMAIL} or ${CONTACT_PHONE}.`,
      },
      { status: 500 }
    );
  }
}
