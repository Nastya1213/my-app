import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(email: string, token: string) {
  const baseUrl =
    process.env.NEXTAUTH_URL ??
    process.env.AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL;

  if (!baseUrl) {
    throw new Error("Не задан URL приложения для письма подтверждения");
  }

  const verifyUrl = `${baseUrl.replace(/\/$/, "")}/verify-email?token=${token}`;

  await resend.emails.send({
    from: process.env.EMAIL_FROM || "Цветочный магазин <onboarding@resend.dev>",
    to: [email],
    subject: "Подтвердите email",
    html: `
      <h2>Подтверждение email</h2>
      <p>
        <a href="${verifyUrl}">Подтвердить email</a>
      </p>
    `,
  });
}
