"use client";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
      callbackUrl: "/",
    });

    console.log("signIn response", res);

    if (res?.ok && res.url) {
      router.replace(res.url);
      router.refresh();
      return;
    }

    const details =
      res?.code === "credentials" || res?.error === "CredentialsSignin"
        ? "Проверьте email и пароль."
        : res?.error
          ? `Код ошибки: ${res.error}`
          : "Сессия не создалась после успешного ответа Directus.";

    setError(`Не удалось войти. ${details}`);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="relative overflow-hidden bg-[linear-gradient(180deg,#f6f7f7_0%,#ffffff_48%,#f7fbfb_100%)]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_top_left,_rgba(81,168,177,0.16),_transparent_45%),radial-gradient(circle_at_top_right,_rgba(120,127,135,0.12),_transparent_40%)]" />

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <section className="relative rounded-[32px] bg-[#787F87] px-8 py-10 text-white shadow-[0_30px_90px_rgba(120,127,135,0.18)] md:px-12 md:py-14">
            <div className="absolute right-8 top-8 h-20 w-20 rounded-full border border-white/20" />
            <div className="absolute bottom-8 right-16 h-28 w-28 rounded-full bg-white/10 blur-sm" />

            <p className="font-federo text-sm uppercase tracking-[0.35em] text-[#cfe8eb]">
              Bulvar Cvetov
            </p>
            <h1 className="mt-6 max-w-md font-federo text-4xl leading-[1.05] md:text-5xl">
              Войдите, чтобы управлять заказами и адресами в пару касаний.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/80 md:text-lg">
              Личный кабинет поможет быстрее оформлять доставку, следить за
              статусом букетов и хранить любимые адреса без повторного ввода.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                  Быстрый заказ
                </p>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Контакты и адреса уже под рукой, поэтому оформление занимает
                  меньше минуты.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="font-federo text-sm uppercase tracking-[0.2em] text-[#d8eff1]">
                  История покупок
                </p>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  Повторяйте удачные заказы и отслеживайте статусы без звонков и
                  переписок.
                </p>
              </div>
            </div>
          </section>

          <section className="relative rounded-[32px] border border-[#dbe4e6] bg-white p-6 shadow-[0_24px_80px_rgba(1,169,180,0.08)] md:p-8 lg:p-10">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#51A8B1]/50 to-transparent" />

            <p className="font-federo text-sm uppercase tracking-[0.28em] text-[#01A9B4]">
              Личный кабинет
            </p>
            <h2 className="mt-4 font-federo text-3xl text-[#303337] md:text-4xl">
              Вход
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#787F87]">
              Используй email и пароль, которые указывала при регистрации в
              Directus.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="space-y-2">
                <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  className="h-14 w-full rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <label className="block text-sm uppercase tracking-[0.16em] text-[#787F87]">
                    Пароль
                  </label>
                  <span className="text-xs uppercase tracking-[0.14em] text-[#a1acb0]">
                    минимум 6 символов
                  </span>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Введите пароль"
                  required
                  autoComplete="current-password"
                  className="h-14 w-full rounded-full border border-[#d2dbde] bg-[#fbfcfc] px-6 text-[#303337] outline-none transition placeholder:text-[#a0a8ad] focus:border-[#01A9B4] focus:bg-white"
                />
              </div>

              {error && (
                <div className="rounded-[24px] border border-[#f0c8c8] bg-[#fff6f6] px-5 py-4 text-sm leading-6 text-[#b55252]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center rounded-full bg-[#51A8B1] font-federo text-lg uppercase tracking-[0.08em] text-white transition hover:opacity-90"
              >
                Войти в аккаунт
              </button>
            </form>

            <div className="mt-8 rounded-[24px] bg-[#f4f8f8] px-5 py-4 text-sm leading-6 text-[#667178]">
              Нет аккаунта?{" "}
              <Link
                href="/register"
                className="font-federo uppercase tracking-[0.1em] text-[#01A9B4] transition hover:text-[#0b8e97]"
              >
                Создать профиль
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
