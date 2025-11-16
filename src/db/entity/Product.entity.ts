import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Category } from './Category.entity';

@Entity({ name: 'Products' })
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  category_id!: number;

  @Column()
  name!: string;

  @Column({ type: 'text', nullable: true, default: null })
  description: string | null = null;

  @Column()
  price!: number;

  @Column()
  remains!: number;

  @Column()
  is_available!: boolean;

  @Column()
  image_url!: string;

  @Column({ type: 'json', nullable: true, default: null })
  additional_images: any = null;

  @Column({ type: 'numeric', precision: 10, scale: 2, nullable: true, default: null })
  popularity_score: number | null = null;

  @Column()
  created_at!: Date;
  @Column({ type: 'timestamp', nullable: true, default: null })
  updated_at: Date | null = null;

  @ManyToOne(() => Category)
  @JoinColumn({ name: 'category_id' })
  category!: Category;
}
