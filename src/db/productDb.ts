import { AppDataSource } from '../db/AppDataSource';
import { Product } from './entity/Product.entity';
import type ProductInterface from '../types/ProductInterface';
import type { CreateProductInput } from '../types/ProductInput';

// Вспомогательная функция для получения репозитория и инициализации DataSource
const getRepository = async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource.getRepository(Product);
};

// Функция для преобразования Product в ProductInterface (даты в строки)
const formatProduct = (p: Product): ProductInterface => ({
  ...p,
  created_at: p.created_at.toISOString(),
  updated_at: p.updated_at ? p.updated_at.toISOString() : null,
});

/**
 * Получить все продукты
 */
export const getProductsDb = async (): Promise<ProductInterface[]> => {
  const repo = await getRepository();
  const products = await repo.find({ relations: ['category'] });
  return products.map(formatProduct);
};

/**
 * Получить один продукт по ID
 */
export const getProductByIdDb = async (id: number): Promise<ProductInterface | null> => {
  if (!id || id <= 0) return null;
  const repo = await getRepository();
  const product = await repo.findOne({
    where: { id},
    relations: ['category'],
  });
  return product ? formatProduct(product) : null;
};


/**
 * Удалить продукт
 */
export const deleteProductDb = async (id: number): Promise<boolean> => {
  const repo = await getRepository();

  // Удаление из БД
  const result = await repo.delete(id);
  return result.affected === 1;
};

/**
 * Создать продукт
 */
export const addProductDb = async (
  input: CreateProductInput
): Promise<ProductInterface> => {
  const repo = await getRepository();
  const now = new Date();

  const product = repo.create({
    ...input,
    created_at: now,
    updated_at: now,
  });

  const saved = await repo.save(product);
  return getProductByIdDb(saved.id) as Promise<ProductInterface>;
};
