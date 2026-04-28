import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendRegisterEmail(email: string) {
  await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: [email],
    subject: 'Добро пожаловать!',
    html: `
      <h2>Вы успешно зарегистрировались</h2>
      <p>Спасибо за регистрацию в нашем магазине.</p>
    `,
  });
}
