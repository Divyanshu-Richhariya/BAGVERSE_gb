import React from 'react';
import { Category } from '../../types';
import { Filter, RotateCcw, Check, Sparkles } from 'lucide-react';

const fallbackCategories: Category[] = [
  { id: 'cat-backpacks', name: 'Backpacks', slug: 'backpacks', description: 'Ballistic backpacks', image: '', itemCount: 8, isActive: true },
  { id: 'cat-school', name: 'School Bags', slug: 'school-bags', description: 'Ergonomic school bags', image: '', itemCount: 6, isActive: true },
  { id: 'cat-college', name: 'College & Coaching Bags', slug: 'coaching-bags', description: 'Heavy module coaching bags', image: '', itemCount: 5, isActive: true },
  { id: 'cat-laptop', name: 'Laptop & Office Bags', slug: 'laptop-bags', description: 'Executive laptop bags', image: '', itemCount: 7, isActive: true },
  { id: 'cat-travel', name: 'Travel & Duffle Bags', slug: 'travel-duffles', description: 'Gym and travel duffles', image: '', itemCount: 4, isActive: true },
  { id: 'cat-sling', name: 'Sling Bags', slug: 'sling-bags', description: 'Compact cross-body slings', image: '', itemCount: 3, isActive: true },
  { id: 'cat-custom', name: 'Customized & Corporate Bags', slug: 'corporate-bags', description: 'Bespoke corporate bags', image: '', itemCount: 6, isActive: true },
  { id: 'cat-promotional', name: 'Promotional & Tote Bags', slug: 'tote-bags', description: 'Cotton canvas & promotional totes', image: '', itemCount: 4, isActive: true },
];

interface ProductFilterProps {
  categories?: Category[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  sortBy?: string;
  selectedSort?: string;
  onSortChange?: (sort: string) => void;
  onSelectSort?: (sort: string) => void;
  customizableOnly?: boolean;
  onToggleCustomizable?: (val: boolean) => void;
  inStockOnly?: boolean;
  onToggleInStock?: (val: boolean) => void;
  onReset?: () => void;
  totalCount?: number;
}

export const ProductFilter: React.FC<ProductFilterProps> = ({
  categories = fallbackCategories,
  selectedCategory,
  onSelectCategory,
  sortBy,
  selectedSort,
  onSortChange,
  onSelectSort,
  customizableOnly = false,
  onToggleCustomizable,
  inStockOnly = false,
  onToggleInStock,
  onReset,
  totalCount,
}) => {
  const currentSort = selectedSort || sortBy || 'featured';
  const handleSort = (val: string) => {
    if (onSelectSort) onSelectSort(val);
    if (onSortChange) onSortChange(val);
  };

  return (
    <div className="bg-[#0d0d0d] p-6 border border-[#222222] space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#1f1f1f]">
        <div className="flex items-center gap-2 font-serif italic font-bold text-white text-sm">
          <Filter className="w-4 h-4 text-[#c5a059]" />
          <span>Filter & Sieve Collections</span>
          {typeof totalCount === 'number' && (
            <span className="text-[10px] bg-[#141414] border border-[#333333] text-[#c5a059] px-2 py-0.5 ml-1">
              {totalCount} Models
            </span>
          )}
        </div>
        {onReset && (
          <button
            onClick={onReset}
            className="text-[10px] uppercase tracking-wider font-bold text-[#888888] hover:text-[#c5a059] flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Sort Option */}
      <div>
        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-2">
          Sequence By
        </label>
        <select
          value={currentSort}
          onChange={(e) => handleSort(e.target.value)}
          className="w-full px-3.5 py-2.5 text-xs border border-[#2a2a2a] focus:outline-none focus:border-[#c5a059] bg-[#141414] font-medium text-[#e5e5e5] cursor-pointer"
        >
          <option value="featured">Featured & Signature</option>
          <option value="bestseller">Bestselling Models</option>
          <option value="rating">Customer Rating (High to Low)</option>
          <option value="price-asc">Unit Price: Low to High</option>
          <option value="price-desc">Unit Price: High to Low</option>
          <option value="newest">Newest Manufacture</option>
        </select>
      </div>

      {/* Categories List */}
      <div>
        <label className="block text-[10px] font-bold text-[#888888] uppercase tracking-[0.15em] mb-2">
          Categories & Series
        </label>
        <div className="space-y-1">
          <button
            onClick={() => onSelectCategory('All Bags')}
            className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold transition-all flex items-center justify-between cursor-pointer border ${
              selectedCategory === 'All Bags' || selectedCategory === 'all'
                ? 'bg-[#141414] border-[#c5a059] text-[#c5a059]'
                : 'bg-transparent border-transparent text-[#aaaaaa] hover:bg-[#141414] hover:text-white'
            }`}
          >
            <span>All Categories</span>
            {(selectedCategory === 'All Bags' || selectedCategory === 'all') && (
              <Check className="w-3.5 h-3.5 text-[#c5a059]" />
            )}
          </button>

          {(categories || fallbackCategories).map((cat) => {
            const isSelected = selectedCategory === cat.name || selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.name)}
                className={`w-full text-left px-3.5 py-2.5 text-xs font-semibold transition-all flex items-center justify-between cursor-pointer border ${
                  isSelected
                    ? 'bg-[#141414] border-[#c5a059] text-[#c5a059]'
                    : 'bg-transparent border-transparent text-[#aaaaaa] hover:bg-[#141414] hover:text-white'
                }`}
              >
                <span className="truncate">{cat.name}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#c5a059]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Specific Toggles */}
      {(onToggleCustomizable || onToggleInStock) && (
        <div className="pt-3 border-t border-[#1f1f1f] space-y-3">
          {onToggleCustomizable && (
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#aaaaaa] hover:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={customizableOnly}
                onChange={(e) => onToggleCustomizable(e.target.checked)}
                className="w-4 h-4 bg-[#141414] border-[#333333] text-[#c5a059] focus:ring-0 focus:ring-offset-0"
              />
              <span>Custom Logo / Branding Available</span>
            </label>
          )}

          {onToggleInStock && (
            <label className="flex items-center gap-2.5 text-xs font-semibold text-[#aaaaaa] hover:text-white cursor-pointer">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => onToggleInStock(e.target.checked)}
                className="w-4 h-4 bg-[#141414] border-[#333333] text-[#c5a059] focus:ring-0 focus:ring-offset-0"
              />
              <span>In Stock Ready for Factory Dispatch</span>
            </label>
          )}
        </div>
      )}

      {/* B2B Callout in Filter */}
      <div className="bg-[#111111] p-4 border border-[#c5a059]/30 text-xs">
        <p className="font-serif italic font-bold text-white flex items-center gap-1.5 mb-1">
          <Sparkles className="w-3.5 h-3.5 text-[#c5a059]" />
          <span>Procuring 50+ Units?</span>
        </p>
        <p className="text-[11px] text-[#888888] leading-relaxed">
          Access tiered corporate pricing with customized institute crest printing.
        </p>
      </div>
    </div>
  );
};
