import React from 'react';
import { Category } from '../../types';
import { ArrowRight, Sparkles } from 'lucide-react';

const defaultCategories: Category[] = [
  {
    id: 'cat-backpacks',
    name: 'Backpacks',
    slug: 'backpacks',
    description: 'Multi-purpose ergonomic backpacks for everyday commute, study, and adventures.',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
    itemCount: 4,
    isActive: true,
  },
  {
    id: 'cat-school',
    name: 'School Bags',
    slug: 'school-bags',
    description: 'Durable, orthopedic-designed lightweight school bags for kindergarten to high school.',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&auto=format&fit=crop&q=80',
    itemCount: 3,
    isActive: true,
  },
  {
    id: 'cat-college',
    name: 'College & Coaching Bags',
    slug: 'college-bags',
    description: 'Stylish study backpacks with modular tablet/book sleeves designed for coaching institutes and students.',
    image: 'https://images.unsplash.com/photo-1577733966973-d680bffd2e80?w=600&auto=format&fit=crop&q=80',
    itemCount: 3,
    isActive: true,
  },
  {
    id: 'cat-laptop',
    name: 'Laptop & Office Bags',
    slug: 'laptop-bags',
    description: 'Water-resistant corporate laptop bags with padded shockproof tech sleeves and USB charging ports.',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=600&auto=format&fit=crop&q=80',
    itemCount: 4,
    isActive: true,
  },
  {
    id: 'cat-travel',
    name: 'Travel & Duffle Bags',
    slug: 'travel-bags',
    description: 'High-capacity weekender duffles and cabin travel backpacks built with ballistic nylon.',
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&auto=format&fit=crop&q=80',
    itemCount: 2,
    isActive: true,
  },
  {
    id: 'cat-sling',
    name: 'Sling & Messenger Bags',
    slug: 'sling-bags',
    description: 'Compact cross-body sling packs for urban essentials, quick commute, and travel safety.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80',
    itemCount: 2,
    isActive: true,
  },
  {
    id: 'cat-custom',
    name: 'Customized & Corporate Bags',
    slug: 'customized-bags',
    description: 'Fully customizable bag production with custom embroidery, screen printing, rubber tags, and gift packaging.',
    image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=600&auto=format&fit=crop&q=80',
    itemCount: 3,
    isActive: true,
  },
  {
    id: 'cat-promotional',
    name: 'Promotional & Tote Bags',
    slug: 'promotional-bags',
    description: 'Eco-friendly organic canvas cotton totes and lightweight promotional convention carry bags.',
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format&fit=crop&q=80',
    itemCount: 2,
    isActive: true,
  },
];

interface CategoryGridProps {
  categories?: Category[];
  onSelectCategory: (catId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories = defaultCategories, onSelectCategory }) => {
  const displayCategories = categories && categories.length > 0 ? categories : defaultCategories;

  return (
    <section className="py-16 bg-[#050505] border-b border-[#222222]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.2em] border border-[#c5a059]/40 bg-[#111111] px-3 py-1">
              Curated Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif italic text-white mt-3 tracking-tight">
              Collections by Category
            </h2>
            <p className="text-xs sm:text-sm text-[#888888] mt-1 max-w-xl">
              Precision manufactured for educational institutions, corporate executives, and distinguished commuters.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('All Bags')}
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-[#c5a059] hover:text-[#dfba73] transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>View All Collections</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {displayCategories.map((cat) => (
            <div
              key={cat.id}
              onClick={() => onSelectCategory(cat.name)}
              className="group relative bg-[#0d0d0d] border border-[#222222] hover:border-[#c5a059] transition-all duration-300 overflow-hidden cursor-pointer flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#111111]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-[#050505]/90 border border-[#333333] text-[#c5a059] text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 shadow-sm">
                  {cat.itemCount || 3}+ Models
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif italic font-bold text-base text-white group-hover:text-[#c5a059] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-[#888888] line-clamp-2 mt-1 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#1f1f1f] flex items-center justify-between text-[10px] uppercase tracking-widest font-bold text-[#888888] group-hover:text-[#c5a059]">
                  <span>Explore Series</span>
                  <ArrowRight className="w-3 h-3 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
