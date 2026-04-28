// src/app/verify-email/page.tsx
import { AppDataSource, initDataSource } from "@/db/AppDataSource";
import { EmailVerificationToken } from "@/db/entity/EmailVerificationToken.entity";
import { User } from "@/db/entity/User.entity";

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { token } = await searchParams;

  if (!token) {
    return <h2>Некорректная ссылка подтверждения</h2>;
  }

  await initDataSource();

  const tokenRepo = AppDataSource.getRepository(EmailVerificationToken);
  const userRepo = AppDataSource.getRepository(User);

  const tokenEntity = await tokenRepo.findOne({ where: { token } });

  if (!tokenEntity) {
    return <h2>Токен недействителен или уже использован</h2>;
  }

  const user = await userRepo.findOne({ where: { email: tokenEntity.email } });
  if (!user) {
    return <h2>Пользователь не найден</h2>;
  }

  // ✅ Обновляем поле emailVerified вместо is_active
  user.emailVerified = new Date();
  await userRepo.save(user);

  // Удаляем токен
  await tokenRepo.delete({ token });

  return <h2>Email успешно подтверждён</h2>;
}
