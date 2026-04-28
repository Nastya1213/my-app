import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(email: string, token: string) {
  const verifyUrl = `${process.env.NEXTAUTH_URL}/verify-email?token=${token}`;

  await resend.emails.send({
    from: "Цветочный магазин <onboarding@resend.dev>",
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
