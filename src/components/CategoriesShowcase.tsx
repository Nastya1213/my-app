import Link from 'next/link';

interface Category {
  id: number;
  name: string;
  image?: string | null;
}

const PLACEHOLDER_COLORS = [
  'bg-rose-100',
  'bg-amber-100',
  'bg-teal-100',
  'bg-violet-100',
  'bg-sky-100',
  'bg-pink-100',
];

export default function CategoriesShowcase({
  categories,
}: {
  categories: Category[];
}) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="font-federo text-3xl sm:text-4xl text-dark-blue text-center mb-10">
        КАТЕГОРИИ
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {categories.map((cat, i) => (
          <Link
            key={cat.id}
            href={`/catalog?category=${cat.id}`}
            className="group relative rounded-2xl overflow-hidden aspect-[3/4]"
          >
            <div
              className={`absolute inset-0 ${PLACEHOLDER_COLORS[i % PLACEHOLDER_COLORS.length]} group-hover:scale-105 transition-transform duration-300`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-federo text-lg text-white">{cat.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
