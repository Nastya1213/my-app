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