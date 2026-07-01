// import { NextResponse } from "next/server";
// import { Resend } from "resend";

// const resend = new Resend(process.env.RESEND_API_KEY);

// // Where the form submissions land — your Gmail inbox.
// const TO_EMAIL = process.env.CONTACT_TO_EMAIL!;
// // Must be an address on a domain you've verified in Resend (happyrealty.com).
// const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Happy Realty <contact@happyrealty.com>";

// function isValidEmail(email: string) {
//   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
// }

// export async function POST(req: Request) {
//   let body: { name?: string; email?: string; message?: string };

//   try {
//     body = await req.json();
//   } catch {
//     return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
//   }

//   const name = body.name?.trim();
//   const email = body.email?.trim();
//   const message = body.message?.trim();

//   if (!name || !email || !message) {
//     return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
//   }
//   if (!isValidEmail(email)) {
//     return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
//   }
//   if (!process.env.RESEND_API_KEY || !TO_EMAIL) {
//     console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL env vars.");
//     return NextResponse.json(
//       { error: "The contact form isn't configured yet. Please try again later." },
//       { status: 500 }
//     );
//   }

//   try {
//     const { error } = await resend.emails.send({
//       from: FROM_EMAIL,
//       to: TO_EMAIL,
//       replyTo: email,
//       subject: `New inquiry from ${name} — Happy Realty website`,
//       text: `New contact form submission\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
//       html: `
//         <div style="font-family: sans-serif; line-height: 1.6;">
//           <h2 style="margin-bottom: 4px;">New inquiry — Happy Realty website</h2>
//           <p><strong>Name:</strong> ${escapeHtml(name)}</p>
//           <p><strong>Email:</strong> ${escapeHtml(email)}</p>
//           <p><strong>Message:</strong></p>
//           <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
//         </div>
//       `,
//     });

//     if (error) {
//       console.error("Resend error:", error);
//       return NextResponse.json({ error: "Failed to send your message. Please try again." }, { status: 502 });
//     }

//     return NextResponse.json({ success: true });
//   } catch (err) {
//     console.error("Contact form send failed:", err);
//     return NextResponse.json({ error: "Failed to send your message. Please try again." }, { status: 500 });
//   }
// }

// function escapeHtml(str: string) {
//   return str
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;");
// }






import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);
const TO_EMAIL = process.env.CONTACT_TO_EMAIL!;
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL ?? "Happy Realty <contact@happyrealty.com>";

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ------------------------------------------------------------------
 *  POST /api/contact
 *
 *  Handles two form types via `type` field in the body:
 *   - "booking" → from the property card dialog (name + phone + property)
 *   - anything else → from the main contact form (name + email + message)
 * ------------------------------------------------------------------ */
export async function POST(req: Request) {
  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY || !TO_EMAIL) {
    console.error("Missing RESEND_API_KEY or CONTACT_TO_EMAIL env vars.");
    return NextResponse.json(
      { error: "Mail service not configured. Please try again later." },
      { status: 500 }
    );
  }

  // ── Booking request (property card dialog) ──────────────────────────────
  if (body.type === "booking") {
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const propertyName = body.propertyName?.trim();
    const propertyLocation = body.propertyLocation?.trim();
    const propertyTagline = body.propertyTagline?.trim();

    if (!name || !phone || !propertyName) {
      return NextResponse.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    const subject = `📞 Call Request — ${propertyName} — Happy Realty`;

    const html = `
      <div style="font-family:sans-serif;max-width:560px;margin:0 auto;line-height:1.6;color:#1a1a1a;">
        <div style="background:#b45309;border-radius:12px 12px 0 0;padding:28px 28px 20px;">
          <p style="margin:0 0 4px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.65);">
            New Call Booking — Happy Realty
          </p>
          <h1 style="margin:0;font-size:22px;color:#fff;">${esc(propertyName)}</h1>
          ${propertyLocation ? `<p style="margin:4px 0 0;font-size:12px;color:rgba(255,255,255,.7);">📍 ${esc(propertyLocation)}${propertyTagline ? ` &nbsp;·&nbsp; ${esc(propertyTagline)}` : ""}</p>` : ""}
        </div>
        <div style="background:#fafaf9;border-radius:0 0 12px 12px;padding:24px 28px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:13px;color:#737373;width:110px;">Name</td>
              <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:14px;font-weight:600;">${esc(name)}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;font-size:13px;color:#737373;">Phone</td>
              <td style="padding:10px 0;font-size:14px;font-weight:600;">${esc(phone)}</td>
            </tr>
          </table>
          <p style="margin:20px 0 0;padding:12px 16px;background:#fff7ed;border-left:3px solid #f97316;font-size:13px;color:#7c2d12;border-radius:0 6px 6px 0;">
            Reach out <strong>Mon–Sat, 9 AM–8 PM IST</strong>. Aim to call within 24 hours.
          </p>
          <p style="margin:16px 0 0;font-size:11px;color:#a3a3a3;">
            Submitted via the Happy Realty website property listing — "${esc(propertyName)}"
          </p>
        </div>
      </div>
    `;

    const text = `New call booking\n\nProperty: ${propertyName}\nLocation: ${propertyLocation ?? "—"}\n\nName: ${name}\nPhone: ${phone}\n\nReach out Mon–Sat 9AM–8PM IST. Target response within 24 hours.`;

    try {
      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        subject,
        text,
        html,
      });
      if (error) {
        console.error("Resend booking error:", error);
        return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 502 });
      }
      return NextResponse.json({ success: true });
    } catch (err) {
      console.error("Booking send failed:", err);
      return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 500 });
    }
  }

  // ── General contact form ────────────────────────────────────────────────
  const name = body.name?.trim();
  const email = body.email?.trim();
  const message = body.message?.trim();

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Please fill in every field." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const subject = `New inquiry from ${name} — Happy Realty website`;

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;line-height:1.6;color:#1a1a1a;">
      <div style="background:#134e4a;border-radius:12px 12px 0 0;padding:28px 28px 20px;">
        <p style="margin:0 0 4px;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.6);">
          Contact Form — Happy Realty
        </p>
        <h1 style="margin:0;font-size:20px;color:#fff;">New inquiry from ${esc(name)}</h1>
      </div>
      <div style="background:#fafaf9;border-radius:0 0 12px 12px;padding:24px 28px;">
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:13px;color:#737373;width:90px;">Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:14px;font-weight:600;">${esc(name)}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:13px;color:#737373;">Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #e5e5e5;font-size:14px;"><a href="mailto:${esc(email)}">${esc(email)}</a></td>
          </tr>
          <tr>
            <td style="padding:10px 0;vertical-align:top;font-size:13px;color:#737373;">Message</td>
            <td style="padding:10px 0;font-size:14px;">${esc(message).replace(/\n/g, "<br/>")}</td>
          </tr>
        </table>
      </div>
    </div>
  `;

  const text = `New contact form submission\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

  try {
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject,
      text,
      html,
    });
    if (error) {
      console.error("Resend contact error:", error);
      return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 502 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact send failed:", err);
    return NextResponse.json({ error: "Failed to send. Please try again." }, { status: 500 });
  }
}