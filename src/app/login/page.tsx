// src/app/login/page.tsx
"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false, // не редиректим автоматически
    });

    if (res?.error) {
      setError(res.error); // "Неверный email или пароль" и т.д.
    } else {
      window.location.href = "/"; // или куда хочешь после входа
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-6">Вход</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Пароль"
          required
          className="w-full p-3 border rounded"
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded">
          Войти
        </button>
        {error && <p className="text-red-500">{error}</p>}
      </form>
    </div>
  );
}