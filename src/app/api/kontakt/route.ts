import { Resend } from "resend";
import { contactSchema, formErrors } from "@/lib/contact";

export async function POST(request: Request) {
  const rawBody = await request.text();
  if (rawBody.length > 20000) return Response.json({ message: formErrors.invalid }, { status: 413 });

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ message: formErrors.invalid }, { status: 400 });
  }

  const result = contactSchema.safeParse(payload);
  if (!result.success) return Response.json({ message: formErrors.invalid }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    return Response.json({ message: formErrors.unavailable }, { status: 503 });
  }

  const { name, email, projectType, message } = result.data;
  try {
    const resend = new Resend(RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `FORMA — zapytanie o projekt: ${projectType}`,
      text: `Imię i nazwisko: ${name}\nE-mail: ${email}\nRodzaj projektu: ${projectType}\n\n${message}`,
    });
    if (error) return Response.json({ message: formErrors.failed }, { status: 502 });
    return Response.json({ message: "Wiadomość została wysłana." });
  } catch {
    return Response.json({ message: formErrors.failed }, { status: 502 });
  }
}
