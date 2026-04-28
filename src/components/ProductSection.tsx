// src/components/ProductSection.tsx
import ProductCard from './ProductCard';
import SectionHeaderWithButton from './SectionHeaderWithButton';
import ProductCarousel from './ProductCarousel';

interface SectionProps {
  title: string;
 products: Array<{
  id: number;
  name: string;
  price: number;
  imageId?: string | null;
}>;
}

export default function ProductSection({ title, products }: SectionProps) {
  return (
    <section className="max-w-7xl mx-auto py-16">
      <SectionHeaderWithButton title={title} />
      
      {/* Карусель вместо grid */}
      <ProductCarousel>
        {products.map((p) => (
          <ProductCard key={p.id} {...p} />
        ))}
      </ProductCarousel>
    </section>
  );
}