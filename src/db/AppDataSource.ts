import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Product } from './entity/Product.entity';
import { Category } from './entity/Category.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'anastasiaponomareva',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'bulvar', 
  synchronize: false, // Важно! У тебя уже есть таблицы, пусть не трогает их
  logging: false,
  entities: [Product, Category],
});

export const initDataSource = async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
};
