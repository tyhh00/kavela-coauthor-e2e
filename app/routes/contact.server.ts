import { data } from "react-router";

// GET handler — serves static info (could be extended to load from a DB)
export async function contactLoader() {
  return data({ ok: true });
}

// POST handler — processes the contact form submission
// Wire up your email provider (Resend, SendGrid, etc.) or save to a database here.
export async function contactAction({ request }: { request: Request }) {
  const formData = await request.formData();
  const name    = String(formData.get("name")    ?? "").trim();
  const email   = String(formData.get("email")   ?? "").trim();
  const subject = String(formData.get("subject")  ?? "").trim();
  const message = String(formData.get("message")  ?? "").trim();

  const errors: Record<string, string> = {};
  if (!name)                         errors.name    = "Name is required";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Valid email is required";
  if (!message || message.length < 10) errors.message = "Message must be at least 10 characters";
  if (Object.keys(errors).length) return data({ errors }, { status: 400 });

  // TODO: wire up your email service or save to database here.
  // e.g. await sendEmail({ to: "hello@dailygrindpdx.com", from: email, subject: subject || "New Contact", text: message });
  console.log("📬 Contact form submission:", { name, email, subject, message });

  return data({ ok: true, message: "Message received!" }, { status: 200 });
}
