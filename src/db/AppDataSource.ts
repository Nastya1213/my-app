// src/db/AppDataSource.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from './entity/User.entity';
import { Role } from './entity/Role.entity';
import { EmailVerificationToken } from './entity/EmailVerificationToken.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST ?? 'localhost',
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USER ?? 'anastasiaponomareva',
  password: process.env.DB_PASSWORD ?? '',
  database: process.env.DB_NAME ?? 'bulvar',
  synchronize: false,
  logging: false,
  entities: [
    User,
    Role,
    EmailVerificationToken
  ],
});

export const initDataSource = async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
  return AppDataSource;
};
