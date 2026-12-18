import { NextResponse } from "next/server";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, projectType, budget, notes } = body ?? {};

    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (
      !email ||
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      return NextResponse.json(
        { error: "Please enter a valid email address so I can reply." },
        { status: 400 }
      );
    }

    const clientName = name.trim();
    const clientEmail = email.trim();
    const clientPhone =
      phone && typeof phone === "string" && phone.trim()
        ? phone.trim()
        : "Not provided";
    const selectedType =
      projectType && typeof projectType === "string" && projectType.trim()
        ? projectType.trim()
        : "Not specified";
    const selectedBudget =
      budget && typeof budget === "string" && budget.trim()
        ? budget.trim()
        : "Not specified";
    const additionalNotes =
      notes && typeof notes === "string" && notes.trim()
        ? notes.trim()
        : "None";

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail =
      process.env.CONTACT_EMAIL || "yacine.silem.dev@gmail.com";

    if (!resendApiKey) {
      if (process.env.NODE_ENV === "development") {
        console.warn(
          "RESEND_API_KEY is not defined. Email logged locally in development mode."
        );
        console.log({
          clientName,
          clientEmail,
          clientPhone,
          selectedType,
          selectedBudget,
          additionalNotes,
        });

        return NextResponse.json({
          success: true,
          message: "Quote request received in local test mode.",
        });
      }

      console.error(
        "RESEND_API_KEY is missing in production environment variables."
      );
      return NextResponse.json(
        {
          error:
            "Email service is not yet configured in production. Please add RESEND_API_KEY in your hosting dashboard or email yacine.silem.dev@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(clientName);
    const safeEmail = escapeHtml(clientEmail);
    const safePhone = escapeHtml(clientPhone);
    const safeType = escapeHtml(selectedType);
    const safeBudget = escapeHtml(selectedBudget);
    const safeNotes = escapeHtml(additionalNotes);

    const htmlEmail = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #081914; margin: 0; padding: 24px; color: #EDF1EB; }
          .container { max-width: 580px; margin: 0 auto; background: #123027; border: 1px solid rgba(237, 241, 235, 0.14); border-radius: 12px; overflow: hidden; }
          .header { background: #081914; padding: 24px 28px; border-bottom: 1px solid rgba(237, 241, 235, 0.1); }
          .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #EDF1EB; }
          .header p { margin: 6px 0 0; font-size: 13px; color: #9AA9A2; }
          .content { padding: 28px; }
          .row { margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid rgba(237, 241, 235, 0.08); }
          .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700; color: #9AA9A2; margin-bottom: 4px; }
          .value { font-size: 15px; color: #EDF1EB; line-height: 1.4; font-weight: 500; }
          .badge { display: inline-block; padding: 4px 10px; background: rgba(145, 184, 181, 0.14); border: 1px solid #91B8B5; border-radius: 8px; font-size: 12px; font-weight: 600; color: #EDF1EB; }
          .notes-box { background: #0B211B; border: 1px solid rgba(145, 184, 181, 0.16); border-radius: 8px; padding: 14px 16px; font-size: 14px; line-height: 1.5; color: #EDF1EB; white-space: pre-wrap; }
          .footer { padding: 20px 28px; background: #081914; border-top: 1px solid rgba(237, 241, 235, 0.1); text-align: center; }
          .reply-btn { display: inline-block; padding: 12px 24px; background: #91B8B5; color: #081914 !important; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 14px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>codillylab — New Quote Request</h1>
            <p>Submitted via the codillylab portfolio quote form</p>
          </div>
          <div class="content">
            <div class="row">
              <div class="label">Client Name</div>
              <div class="value">${safeName}</div>
            </div>
            <div class="row">
              <div class="label">Client Email</div>
              <div class="value"><a href="mailto:${safeEmail}" style="color: #91B8B5; text-decoration: none;">${safeEmail}</a></div>
            </div>
            <div class="row">
              <div class="label">WhatsApp / Phone</div>
              <div class="value">${safePhone}</div>
            </div>
            <div class="row">
              <div class="label">Project Type</div>
              <div class="value"><span class="badge">${safeType}</span></div>
            </div>
            <div class="row">
              <div class="label">Estimated Budget</div>
              <div class="value">${safeBudget}</div>
            </div>
            <div style="margin-top: 18px;">
              <div class="label">Project Details &amp; Notes</div>
              <div class="notes-box">${safeNotes}</div>
            </div>
          </div>
          <div class="footer">
            <a href="mailto:${safeEmail}?subject=Re%3A%20Your%20codillylab%20Quote%20Request" class="reply-btn">Reply to ${safeName}</a>
          </div>
        </div>
      </body>
      </html>
    `;

    const plainText = `
codillylab — New Quote Request
==============================
Client Name: ${clientName}
Client Email: ${clientEmail}
WhatsApp / Phone: ${clientPhone}
Project Type: ${selectedType}
Estimated Budget: ${selectedBudget}

Project Details & Notes:
${additionalNotes}
    `.trim();

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: "codillylab Quote <onboarding@resend.dev>",
        to: [recipientEmail],
        reply_to: clientEmail,
        subject: `[codillylab Quote] ${sanitizeHeader(clientName)} • ${sanitizeHeader(selectedType)}`,
        html: htmlEmail,
        text: plainText,
      }),
    });

    if (!resendResponse.ok) {
      const errorData = await resendResponse.json().catch(() => ({}));
      console.error("Resend API rejected email dispatch:", errorData);
      return NextResponse.json(
        {
          error:
            errorData.message ||
            "Unable to deliver email via Resend. Please check your credentials.",
        },
        { status: resendResponse.status }
      );
    }

    const data = await resendResponse.json().catch(() => ({}));
    return NextResponse.json(
      {
        success: true,
        message:
          "Your quote request has been sent successfully! I will review your requirements and reply with a custom quote within 24 hours.",
        id: data.id,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API internal error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}
