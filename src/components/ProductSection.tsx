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
    image?: {
      id: string;
    } | null;
  }>;
}

export default function ProductSection({ title, products }: SectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="rounded-[32px] border border-[#dbe4e6] bg-white/90 p-4 shadow-[0_24px_80px_rgba(1,169,180,0.07)] backdrop-blur-sm sm:p-6">
        <SectionHeaderWithButton title={title} />

        <ProductCarousel>
          {products.map((p) => (
            <ProductCard key={p.id} {...p} variant="carousel" />
          ))}
        </ProductCarousel>
      </div>
    </section>
  );
}
