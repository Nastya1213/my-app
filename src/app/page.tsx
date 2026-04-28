// src/app/page.tsx
import Header from '../components/Header/Header';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import CategoriesShowcase from '../components/CategoriesShowcase';
import Benefits from '../components/Benefits';
import CareTipsPreview from '../components/CareTipsPreview';
import ReviewSection from '../components/ReviewSection';
import FAQ from '../components/FAQ/FAQ';
import Footer from '../components/Footer';
import { getProducts, getCategories } from '@/lib/directus';

export default async function Home() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const weekBouquets = products.map((p: any) => ({
    id: p.id,
    name: p.name,
    price: p.price,
    image: p.image ? { id: p.image } : null,
  }));

  return (
    <div className="min-h-screen bg-white w-full overflow-hidden">
      <Header />
      <Hero />
      {/* <CategoriesShowcase categories={categories} /> */}
      <ProductSection title="БУКЕТЫ НЕДЕЛИ" products={weekBouquets} />
      <Benefits />
      <ProductSection title="ДОСТАВКА ЦВЕТОВ В НОВОСИБИРСКЕ" products={weekBouquets} />
      <CareTipsPreview />
      <ReviewSection />
      <FAQ />
      <Footer />
    </div>
  );
}
