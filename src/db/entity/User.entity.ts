// src/db/entity/User.entity.ts
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Role } from './Role.entity';

@Entity({ name: 'Users' })
export class User {
  @PrimaryGeneratedColumn('increment')
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  first_name!: string;

  @Column({ type: 'varchar', length: 100 })
  last_name!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255, nullable: true })  // ← добавили
  name: string | null = null;  // можно заполнять как `${first_name} ${last_name}`

  @Column({ type: 'varchar', length: 255, nullable: true })  // ← добавили
  image: string | null = null;
  

  @Column({ type: 'timestamptz', nullable: true })  // ← добавили
  emailVerified: Date | null = null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  phone: string | null = null;

  @Column({ type: 'text' })
  password_hash!: string;

  @ManyToOne(() => Role, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'role_id' })
  role!: Role;

  @Column({ type: 'boolean', default: true })
  is_active!: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  created_at!: Date;

  @Column({ type: 'date', nullable: true })
  birth_date: string | null = null;
}