// src/lib/validation.ts
import { z } from 'zod';

/**
 * Валидация для создания продукта (API-уровень)
 * Принимает данные из JSON (как в ProductInterface)
 */
export const CreateProductSchema = z.object({
  category_id: z.number().int().positive(),
  name: z.string().min(1).max(255),
  // undefined → null
  description: z.string().nullable().optional().default(null),
  price: z.number().positive(),
  remains: z.number().int().min(0),
  is_available: z.boolean(),
  image_url: z.string().url(),
  additional_images: z.any().nullable().optional(),
  // undefined → null
  popularity_score: z.number().nullable().optional().default(null),
});

/**
 * Для обновления — все поля опциональные
 */
export const UpdateProductSchema = CreateProductSchema.partial();


// =============================================================================
// ВСПОМОГАТЕЛЬНАЯ ФУНКЦИЯ: парсинг даты из "ДД.ММ.ГГГГ" → "ГГГГ-ММ-ДД"
// =============================================================================

const parseDateDDMMYYYY = (dateStr: string): string | null => {
  const regex = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/;
  const match = dateStr.match(regex);
  if (!match) return null;

  const [, rawDay, rawMonth, rawYear] = match;
  const day = rawDay.padStart(2, '0');
  const month = rawMonth.padStart(2, '0');
  const year = rawYear;

  const isoStr = `${year}-${month}-${day}`;
  const date = new Date(isoStr);

  // Проверка корректности даты (например, 30.02.2025 — недопустимо)
  const isValidDate =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day);

  return isValidDate ? isoStr : null;
};

// Кастомный Zod-типа для даты в формате "ДД.ММ.ГГГГ"
const DateDDMMYYYYSchema = z.string().transform((val, ctx) => {
  if (val === null || val === undefined || val.trim() === '') {
    return null;
  }

  const parsed = parseDateDDMMYYYY(val.trim());
  if (!parsed) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'Неверный формат даты. Используйте ДД.ММ.ГГГГ (например, 24.11.2025)',
    });
    return z.NEVER;
  }

  return parsed; // "2025-11-24"
});



// =============================================================================
// СХЕМЫ ДЛЯ ПОЛЬЗОВАТЕЛЕЙ
// =============================================================================

export const RegisterSchema = z.object({
  first_name: z
    .string()
    .min(1, 'Имя обязательно')
    .max(100, 'Имя не может быть длиннее 100 символов'),
  last_name: z
    .string()
    .min(1, 'Фамилия обязательна')
    .max(100, 'Фамилия не может быть длиннее 100 символов'),
  email: z
    .string()
    .email('Некорректный адрес электронной почты')
    .max(255, 'Email слишком длинный'),
  phone: z
    .string()
    .regex(/^[\+]?[78][\d\-\(\)\s]{10,19}$/, 'Некорректный номер телефона')
    .optional()
    .nullable()
    .transform((val) => (val ? val.trim() : null)),
  password: z
    .string()
    .min(6, 'Пароль должен содержать не менее 6 символов')
    .max(100, 'Пароль слишком длинный'),
  birth_date: DateDDMMYYYYSchema.optional().nullable(),
});

export const LoginSchema = z.object({
  email: z
    .string()
    .email('Некорректный адрес электронной почты')
    .max(255, 'Email слишком длинный'),
  password: z
    .string()
    .min(1, 'Пароль обязателен'),
});

export const UpdateProfileSchema = z.object({
  first_name: z
    .string()
    .min(1, 'Имя обязательно')
    .max(100, 'Имя не может быть длиннее 100 символов')
    .optional(),
  last_name: z
    .string()
    .min(1, 'Фамилия обязательна')
    .max(100, 'Фамилия не может быть длиннее 100 символов')
    .optional(),
  phone: z
    .string()
    .regex(/^[\+]?[78][\d\-\(\)\s]{10,19}$/, 'Некорректный номер телефона')
    .optional()
    .nullable()
    .transform((val) => (val ? val.trim() : null)),
  birth_date: DateDDMMYYYYSchema.optional().nullable(),
});

// =============================================================================
// ТИПЫ TypeScript
// =============================================================================

export type RegisterDto = z.infer<typeof RegisterSchema>;
export type LoginDto = z.infer<typeof LoginSchema>;
export type UpdateProfileDto = z.infer<typeof UpdateProfileSchema>;


