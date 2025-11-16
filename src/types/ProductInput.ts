import { Product } from '../db/entity/Product.entity';

/**
 * Данные для создания продукта (для TypeORM)
 * Все поля — как в Entity, без id, дат и category
 */
export type CreateProductInput = Omit<
  Product,
  'id' | 'created_at' | 'updated_at' | 'category'
>;

/**
 * Данные для обновления — частичные
 */
export type UpdateProductInput = Partial<CreateProductInput>;