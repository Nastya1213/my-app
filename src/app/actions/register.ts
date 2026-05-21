// src/app/actions/register.ts
"use server";

import { registerDirectusUser } from "@/lib/directus-auth";
import { RegisterSchema } from "@/lib/validation";

export async function registerUser(formData: FormData) {
  try {
    const parsed = RegisterSchema.pick({
      first_name: true,
      last_name: true,
      email: true,
      password: true,
    }).safeParse({
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      password: formData.get("password"),
    });

    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message || "Ошибка валидации" };
    }

    await registerDirectusUser({
      first_name: parsed.data.first_name.trim(),
      last_name: parsed.data.last_name.trim(),
      email: parsed.data.email.trim().toLowerCase(),
      password: parsed.data.password,
    });

    return {
      success: true,
      message:
        "Регистрация успешна. Directus отправил письмо для подтверждения email.",
    };
  } catch (error) {
    console.error("registerUser failed", error);
    return {
      error:
        error instanceof Error
          ? error.message
          : "Не удалось завершить регистрацию в Directus.",
    };
  }
}
