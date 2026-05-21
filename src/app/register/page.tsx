"use client";

import Footer from "@/components/Footer";
import Header from "@/components/Header/Header";
import { registerUser } from "@/app/actions/register";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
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

    setIsLoading(false);
    setIsSuccess(true);
    setMessage(
      result.message ||
        `Письмо отправлено на ${email.trim()}. Проверьте почту, включая папку "Спам".`
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f5f9f9_42%,#ffffff_100%)]">
        <div className="pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-[#51A8B1]/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-16 right-0 h-80 w-80 rounded-full bg-[#787F87]/10 blur-3xl" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <section className="order-2 rounded-[32px] bg-white/80 p-8 ring-1 ring-[#dbe4e6] backdrop-blur-sm lg:order-1 lg:p-10">
            <p className="font-federo text-sm uppercase tracking-[0.28em] text-[#01A9B4]">
              Новый аккаунт
            </p>
            <h1 className="mt-4 font-federo text-3xl text-[#303337] md:text-4xl">
              Регистрация
            </h1>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#787F87]">
              Создай личный кабинет, чтобы сохранять адреса доставки, быстрее
              оформлять заказы и отслеживать свои букеты в одном месте.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-[24px] bg-[#f4f8f8] p-5">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
                  Адреса
                </p>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  Сохраняй домашний, рабочий и адреса получателей, чтобы не
                  вводить их заново.
                </p>
              </div>
              <div className="rounded-[24px] bg-[#f4f8f8] p-5">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#01A9B4]">
                  Заказы
                </p>
                <p className="mt-3 text-sm leading-6 text-[#667178]">
                  Отслеживай историю покупок и быстро повторяй понравившиеся
                  композиции.
                </p>
              </div>
            </div>

            <div className="mt-8 rounded-[24px] border border-dashed border-[#c5d7da] px-5 py-4 text-sm leading-6 text-[#667178]">
              После регистрации Directus отправит письмо для подтверждения
              email. Пока проект в локальной среде, тестовые письма можно
              смотреть в Mailtrap.
            </div>
          </section>

          <section className="order-1 relative rounded-[32px] bg-[#787F87] p-6 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:p-8 lg:order-2 lg:p-10">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
            <div className="absolute right-8 top-8 h-24 w-24 rounded-full border border-white/15" />

            {isSuccess ? (
              <div className="flex min-h-[540px] flex-col justify-center">
                <p className="font-federo text-sm uppercase tracking-[0.28em] text-[#d8eff1]">
                  Аккаунт создан
                </p>
                <h2 className="mt-5 font-federo text-4xl leading-tight md:text-5xl">
                  Почти готово
                </h2>
                <p className="mt-6 max-w-lg text-base leading-7 text-white/80">
                  {message}
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href="/login"
                    className="flex h-14 items-center justify-center rounded-full bg-[#51A8B1] px-8 font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
                  >
                    Перейти ко входу
                  </Link>
                  <Link
                    href="/"
                    className="flex h-14 items-center justify-center rounded-full border border-white/20 px-8 font-federo text-lg uppercase tracking-[0.08em] text-white/90 transition hover:bg-white/10"
                  >
                    На главную
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <p className="font-federo text-sm uppercase tracking-[0.28em] text-[#d8eff1]">
                  Bulvar Cvetov
                </p>
                <h2 className="mt-4 font-federo text-3xl md:text-4xl">
                  Создай профиль и сохрани любимые сценарии доставки.
                </h2>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-sm uppercase tracking-[0.16em] text-white/75">
                        Имя
                      </label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                        className="h-14 w-full rounded-full border border-white/15 bg-white/10 px-6 text-white outline-none transition placeholder:text-white/35 focus:border-[#8ce1e7] focus:bg-white/14"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm uppercase tracking-[0.16em] text-white/75">
                        Фамилия
                      </label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                        className="h-14 w-full rounded-full border border-white/15 bg-white/10 px-6 text-white outline-none transition placeholder:text-white/35 focus:border-[#8ce1e7] focus:bg-white/14"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm uppercase tracking-[0.16em] text-white/75">
                      Email
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-14 w-full rounded-full border border-white/15 bg-white/10 px-6 text-white outline-none transition placeholder:text-white/35 focus:border-[#8ce1e7] focus:bg-white/14"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                      <label className="block text-sm uppercase tracking-[0.16em] text-white/75">
                        Пароль
                      </label>
                      <span className="text-xs uppercase tracking-[0.14em] text-white/45">
                        от 6 символов
                      </span>
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      placeholder="Придумай пароль"
                      className="h-14 w-full rounded-full border border-white/15 bg-white/10 px-6 text-white outline-none transition placeholder:text-white/35 focus:border-[#8ce1e7] focus:bg-white/14"
                    />
                  </div>

                  {error && (
                    <div className="rounded-[24px] border border-[#e8a7a7]/50 bg-[#7f5151]/30 px-5 py-4 text-sm leading-6 text-[#ffe9e9]">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`flex h-14 w-full items-center justify-center rounded-full font-federo text-lg uppercase tracking-[0.08em] text-white transition ${
                      isLoading
                        ? "cursor-not-allowed bg-white/20"
                        : "bg-[#51A8B1] hover:opacity-90"
                    }`}
                  >
                    {isLoading ? "Создаём аккаунт..." : "Зарегистрироваться"}
                  </button>
                </form>

                <div className="mt-8 rounded-[24px] bg-white/10 px-5 py-4 text-sm leading-6 text-white/75">
                  Уже есть аккаунт?{" "}
                  <Link
                    href="/login"
                    className="font-federo uppercase tracking-[0.1em] text-[#c7f3f6] transition hover:text-white"
                  >
                    Войти
                  </Link>
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
