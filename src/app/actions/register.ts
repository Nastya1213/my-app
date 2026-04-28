// src/app/actions/register.ts
"use server";

import crypto from "crypto";
import bcrypt from "bcryptjs";

import { sendVerificationEmail } from "@/lib/mail";
import { AppDataSource, initDataSource } from "@/db/AppDataSource";
import { User } from "@/db/entity/User.entity";
import { Role } from "@/db/entity/Role.entity";
import { EmailVerificationToken } from "@/db/entity/EmailVerificationToken.entity";

export async function registerUser(formData: FormData) {
  await initDataSource();

  const first_name = formData.get("first_name") as string;
  const last_name = formData.get("last_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password || !first_name || !last_name) {
    return { error: "Заполните все поля" };
  }

  const userRepo = AppDataSource.getRepository(User);
  const roleRepo = AppDataSource.getRepository(Role);
  const tokenRepo = AppDataSource.getRepository(EmailVerificationToken);

  if (await userRepo.findOneBy({ email })) {
    return { error: "Пользователь с таким email уже существует" };
  }

  const defaultRole = await roleRepo.findOne({ where: { name: "customer" } });
  if (!defaultRole) {
    return { error: "Роль по умолчанию не найдена" };
  }

  const hashed = await bcrypt.hash(password, 10);
  const token = crypto.randomUUID();

  const newUser = userRepo.create({
    first_name,
    last_name,
    email,
    password_hash: hashed,
    role: defaultRole,
    is_active: true,
    name: `${first_name} ${last_name}`.trim(),
  });

  await userRepo.save(newUser);

  await tokenRepo.save({
    email,
    token,
  });

  await sendVerificationEmail(email, token);

  return {
    success: true,
    message: "Регистрация успешна! Проверьте почту и подтвердите email.",
  };
}
