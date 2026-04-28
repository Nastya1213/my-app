import Header from '@/components/Header/Header';
import BackButton from '@/components/ui/BackButton';
import Image from 'next/image';
import ProductCard from '@/components/ProductCard';
import { getProductById, getRelatedProducts, getImageUrl } from '@/lib/directus';
import Footer from '@/components/Footer';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(Number(id));

  const relatedProducts = product.category_id
    ? await getRelatedProducts(product.category_id, Number(id))
    : [];

  const imageSrc = product.image
    ? getImageUrl(product.image)
    : '/fallback-bouquet.png';

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <BackButton />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Фото */}
          <div className="relative aspect-[2/3] h-auto w-full bg-gray-100 rounded-2xl overflow-hidden">
            <Image
              src={imageSrc}
              alt={product.name}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Информация */}
          <div className="flex flex-col gap-6 font-federo">
            <h1 className="text-3xl">{product.name}</h1>

            <p className="text-2xl text-[#01A9B4]">
              {product.price} ₽
            </p>

            {product.description && (
              <p className="text-gray-700 leading-relaxed">
                {product.description}
              </p>
            )}

            <div className="text-sm text-gray-500">
              {product.remains > 0
                ? `В наличии: ${product.remains} шт.`
                : 'Нет в наличии'}
            </div>

            <button
              className="mt-4 w-full max-w-sm h-14 rounded-full bg-[#01A9B4] text-white text-lg hover:opacity-90 transition disabled:opacity-40"
              disabled={product.remains <= 0}
            >
              Добавить в корзину
            </button>
          </div>
        </div>

        {/* Смотрите также */}
        {relatedProducts.length > 0 && (
          <section className="mt-8">
            <h2 className="text-2xl font-federo mb-6">Смотрите также</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 font-federo">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  id={p.id}
                  name={p.name}
                  price={p.price}
                  image={p.image ? { id: p.image } : null}
                />
              ))}
            </div>
          </section>
        )}
        
      </div>
      <Footer />
    </div>
  );
}
