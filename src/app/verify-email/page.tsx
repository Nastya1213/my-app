// src/app/verify-email/page.tsx
import Link from "next/link";
import { verifyDirectusUserEmail } from "@/lib/directus-auth";

type Props = {
  searchParams: Promise<{ token?: string }>;
};

export default async function VerifyEmailPage({ searchParams }: Props) {
  const { token } = await searchParams;

  if (!token) {
    return <h2>Некорректная ссылка подтверждения</h2>;
  }

  let isSuccess = false;
  let message = "Токен недействителен или уже использован.";

  try {
    await verifyDirectusUserEmail(token);
    isSuccess = true;
    message = "Аккаунт в Directus активирован. Теперь можно войти в систему.";
  } catch (error) {
    message =
      error instanceof Error
        ? error.message
        : "Токен недействителен или уже использован.";
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 rounded-lg shadow bg-white text-center space-y-4">
      <h2
        className={`text-2xl font-semibold ${
          isSuccess ? "text-green-600" : "text-red-600"
        }`}
      >
        {isSuccess ? "Email успешно подтверждён" : "Не удалось подтвердить email"}
      </h2>
      <p className="text-gray-700">{message}</p>
      <Link
        href={isSuccess ? "/login" : "/register"}
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
      >
        {isSuccess ? "Перейти ко входу" : "Вернуться к регистрации"}
      </Link>
    </div>
  );
}
