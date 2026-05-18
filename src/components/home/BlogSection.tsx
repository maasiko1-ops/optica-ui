import Link from 'next/link';
import Image from 'next/image';

const ARTICLES = [
  {
    id: '1',
    slug: 'kak-vybrat-kontaktnye-linzy',
    title: 'Как выбрать контактные линзы: полное руководство',
    excerpt: 'Разбираемся в типах линз, режимах ношения и уходе — всё, что нужно знать перед первой покупкой.',
    date: '2 мая 2026',
    imageUrl: 'https://images.unsplash.com/photo-1758206524001-56b1b1ec72cf?w=600&h=350&fit=crop&auto=format',
    readTime: '5 мин',
  },
  {
    id: '2',
    slug: 'solntsezashchitnye-ochki-2026',
    title: 'Тренды солнцезащитных очков 2026 года',
    excerpt: 'Оверсайз, авиаторы и металлические оправы — что носят этим летом.',
    date: '18 апреля 2026',
    imageUrl: 'https://images.unsplash.com/photo-1467890947394-8171244e5410?w=600&h=350&fit=crop&auto=format',
    readTime: '3 мин',
  },
  {
    id: '3',
    slug: 'proverka-zreniya-rebenka',
    title: 'Когда вести ребёнка к офтальмологу?',
    excerpt: 'Плановые осмотры, первые признаки нарушений зрения и как подготовить малыша к визиту.',
    date: '5 апреля 2026',
    imageUrl: 'https://images.unsplash.com/photo-1766310549795-dd0fc75d499f?w=600&h=350&fit=crop&auto=format',
    readTime: '4 мин',
  },
];

export default function BlogSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">Статьи о зрении</h2>
        <Link href="/blog" className="text-sm text-[#1B6978] font-medium hover:underline">
          Все статьи →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {ARTICLES.map((article) => (
          <Link
            key={article.id}
            href={`/blog/${article.slug}`}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
          >
            {/* Превью */}
            <div className="relative h-44 overflow-hidden">
              <Image
                src={article.imageUrl}
                alt={article.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20" />
              <span className="absolute bottom-3 left-3 text-xs text-white bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
                {article.readTime} чтения
              </span>
            </div>
            {/* Контент */}
            <div className="p-4">
              <p className="text-xs text-gray-400 mb-2">{article.date}</p>
              <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-2 group-hover:text-[#1B6978] transition-colors">
                {article.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{article.excerpt}</p>
              <span className="mt-3 inline-block text-xs text-[#1B6978] font-medium">
                Читать →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
