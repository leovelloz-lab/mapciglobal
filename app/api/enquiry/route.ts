import { NextResponse } from "next/server";

// Placeholder enquiry endpoint.
//
// This validates and acknowledges submissions but does NOT send email, notify
// a CRM, or persist the uploaded file anywhere — there is no backend service
// wired up yet. Before launch, replace the body of this handler with a call to
// a real provider, for example:
//   - Email delivery: Resend (resend.com) or SendGrid
//   - File storage for the uploaded drawing: S3, Cloudinary, or similar
//   - Or swap this route entirely for a forms service like Formspree/Getform
// See README.md ("Connecting the enquiry form") for the exact steps.
export async function POST(request: Request) {
  const formData = await request.formData();

  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // TODO: send this payload to a real email/CRM provider and store the file.
  // Available fields: name, company, email, phone, product, quantity, file, message.

  return NextResponse.json({ ok: true });
}
