import { WEB3FORMS_ACCESS_KEY } from "@/lib/site";

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  whatToAutomate: string;
  message?: string;
  source: string;
}

export interface LeadSubmissionResult {
  success: boolean;
  referenceId: string;
  message: string;
}

export async function submitLeadToWeb3Forms(
  payload: LeadSubmissionPayload
): Promise<LeadSubmissionResult> {
  const cleanName = payload.name.trim();
  const cleanEmail = payload.email.trim();
  const cleanPhone = payload.phone?.trim() || "Not provided";
  const cleanCompany = payload.company?.trim() || "Not provided";
  const cleanTopic = payload.whatToAutomate.trim() || "Other";
  const cleanMessage =
    payload.message?.trim() ||
    `Free Automation Audit request for ${cleanTopic}. Phone: ${cleanPhone}`;

  const referenceId = `ZNX-${Date.now().toString(36).toUpperCase()}`;

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New ZNX Labs Lead (${referenceId}): ${cleanName} | ${cleanTopic}`,
      from_name: "ZNX Labs Website",
      replyto: cleanEmail,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      company: cleanCompany,
      "What To Automate": cleanTopic,
      source: payload.source,
      message: cleanMessage,
      botcheck: "",
    }),
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  if (!response.ok || !data?.success) {
    return {
      success: false,
      referenceId,
      message:
        data?.message ||
        "Unable to submit your request right now. Please message us on WhatsApp or call directly.",
    };
  }

  return {
    success: true,
    referenceId,
    message:
      data.message ||
      "Your automation audit request was sent successfully. We will follow up within 1 business day.",
  };
}
