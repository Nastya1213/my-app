import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Product } from './Product.entity';

@Entity('Category')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'text' })
  name!: string;


  @OneToMany(() => Product, (product) => product.category)
  products!: Product[];
}
