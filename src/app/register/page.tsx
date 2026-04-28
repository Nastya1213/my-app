// src/app/register/page.tsx
"use client";

import { useState } from "react";
import { registerUser } from "@/app/actions/register";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setIsLoading(true);

    const formData = new FormData();
    formData.append("first_name", firstName.trim());
    formData.append("last_name", lastName.trim());
    formData.append("email", email.trim());
    formData.append("password", password);

    const result = await registerUser(formData);

    if ("error" in result) {
      setError(result.error || "Ошибка при регистрации");
      setIsLoading(false);
      return;
    }

    // Регистрация прошла успешно → отправляем magic link
    setMessage("Регистрация успешна. Отправляем письмо подтверждения...");

    const signInResult = await signIn("email", {
      email: email.trim(),
      redirect: false,
      callbackUrl: "/",
    });

    setIsLoading(false);

    if (signInResult?.error) {
      setError(`Не удалось отправить письмо: ${signInResult.error}`);
      return;
    }

    setIsSuccess(true);
    setMessage(`Письмо отправлено на ${email}. Проверьте почту (включая папку «Спам»).`);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center">Регистрация</h1>

      {isSuccess ? (
        <div className="text-center space-y-6">
          <div className="text-green-600 font-medium text-lg">
            Аккаунт создан!
          </div>

          <p className="text-gray-700">{message}</p>

          <div className="pt-4">
            <Link
              href="/login"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Перейти ко входу
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Имя
            </label>
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Фамилия
            </label>
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Пароль
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 p-3 rounded border border-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full p-3 text-white font-medium rounded-lg transition ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {isLoading ? "Регистрация..." : "Зарегистрироваться"}
          </button>
        </form>
      )}

      <p className="mt-8 text-center text-sm text-gray-600">
        Уже есть аккаунт?{" "}
        <Link href="/login" className="text-blue-600 hover:underline font-medium">
          Войти
        </Link>
      </p>
    </div>
  );
}