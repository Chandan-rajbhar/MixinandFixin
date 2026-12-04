import React, { useState } from 'react';
import { ShoppingCart, Search, CheckCircle2 } from 'lucide-react';
import { SHOP_PRODUCTS } from '../data/mockData';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SafeImage } from '../components/ui/SafeImage';
import { BottomSheet } from '../components/sheets/BottomSheet';

export function ShopScreen({ cartCount, onAddToCart, onOpenCart }) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState('M');

  const filtered = SHOP_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.trim().toLowerCase())
  ).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  const openDetail = (prod) => {
    setSelectedProduct(prod);
    setSelectedVariant(prod.variants[0]);
  };

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">Glam Merch Shop</h1>
          <p className="text-xs text-muted mt-0.5">
            Cat&apos;s Junkyard Accessories — glam-approved by Ca&apos;Twinkle
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open cart with ${cartCount} items`}
          className="relative min-h-[42px] px-3.5 rounded-full bg-primary text-on-primary text-xs font-bold inline-flex items-center gap-1.5 shadow-soft"
        >
          <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          <span className="tabular-nums">{cartCount}</span>
        </button>
      </div>

      {/* Highlights strip from website Shop page */}
      <Card padding="p-3" className="bg-surface-low border-border/80 space-y-1 text-[11px] text-ink">
        <p className="flex items-center gap-1.5 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          Unique &amp; bold designs you won&apos;t find in stores
        </p>
        <p className="flex items-center gap-1.5 font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          Stretchy, soft, long-lasting fabric • Great for gifting &amp; shoots
        </p>
      </Card>

      {/* Search & Sort */}
      <div className="flex items-center gap-2">
        <div className="flex-1 flex items-center bg-surface rounded-full border border-border px-3.5 min-h-[42px]">
          <Search className="w-4 h-4 text-muted mr-2 shrink-0" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search shop products"
            placeholder="Search shirts, socks, sets..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-xs text-ink focus:outline-none"
          />
        </div>
        <select
          aria-label="Sort products"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="min-h-[42px] rounded-full border border-border bg-surface px-3 text-xs font-semibold text-ink"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price Low–High</option>
          <option value="price-desc">Price High–Low</option>
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 tablet:grid-cols-3 gap-3">
        {filtered.map((prod) => (
          <Card key={prod.id} padding="p-3" className="flex flex-col justify-between gap-2.5">
            <button
              type="button"
              onClick={() => openDetail(prod)}
              className="text-left space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
            >
              <div className="h-36 rounded-2xl overflow-hidden bg-surface-low">
                <SafeImage src={prod.image} alt={prod.name} width={220} height={160} />
              </div>
              <h2 className="text-xs font-bold text-ink leading-snug line-clamp-2">
                {prod.name}
              </h2>
            </button>

            <div className="space-y-2 pt-1 border-t border-border/50">
              <p className="text-sm font-extrabold text-primary tabular-nums">
                From ${prod.price.toFixed(2)}
              </p>
              <Button
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => onAddToCart(prod, prod.variants[0])}
              >
                Add to Cart
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Product Detail BottomSheet */}
      <BottomSheet
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name || 'Product'}
        subtitle={selectedProduct ? `$${selectedProduct.price.toFixed(2)} • In Stock` : ''}
        footer={
          selectedProduct && (
            <Button
              variant="primary"
              className="w-full"
              onClick={() => {
                onAddToCart(selectedProduct, selectedVariant);
                setSelectedProduct(null);
              }}
            >
              Add to Cart (${selectedProduct.price.toFixed(2)})
            </Button>
          )
        }
      >
        {selectedProduct && (
          <div className="space-y-4">
            <div className="h-56 rounded-card overflow-hidden bg-surface-low border border-border">
              <SafeImage
                src={selectedProduct.image}
                alt={selectedProduct.name}
                width={380}
                height={240}
              />
            </div>
            <p className="text-xs text-ink leading-relaxed">{selectedProduct.description}</p>
            <div className="space-y-2">
              <p className="text-xs font-bold text-muted uppercase tracking-wider">Size / Option</p>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.variants.map((v) => (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={selectedVariant === v}
                    onClick={() => setSelectedVariant(v)}
                    className={`min-h-[40px] px-4 rounded-full text-xs font-bold border ${
                      selectedVariant === v
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface text-ink border-border'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
}
