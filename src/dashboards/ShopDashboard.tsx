import React, { useState } from 'react';
import { Store, Package, Star, CheckCircle2 } from 'lucide-react';
import { DEMO_SHOPS, DEMO_PRODUCTS } from '../data/mockData';

export const ShopDashboard: React.FC = () => {
  const [products, setProducts] = useState(DEMO_PRODUCTS);

  const toggleStock = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-3 py-4 space-y-5 pb-20">
      <div className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg text-stone-900 flex items-center gap-2">
            <Store className="w-5 h-5 text-emerald-700" />
            Local Shop & Supplier Partner
          </h2>
          <p className="text-xs text-stone-500">
            Supplying parts, tools, and agricultural inputs to professionals & villagers
          </p>
        </div>
      </div>

      {/* Partner Shops */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {DEMO_SHOPS.map((shop) => (
          <div key={shop.id} className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-stone-900">{shop.name}</h3>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-lg">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {shop.rating}
              </span>
            </div>
            <p className="text-xs text-stone-600">{shop.category}</p>
            <p className="text-xs text-stone-500 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              {shop.villageName} • Owner: {shop.ownerName}
            </p>
          </div>
        ))}
      </div>

      {/* Product Catalogue */}
      <section className="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3">
        <h3 className="font-bold text-sm text-stone-900 flex items-center gap-2">
          <Package className="w-4 h-4 text-emerald-700" />
          Product Catalogue & Inventory
        </h3>
        <div className="divide-y divide-stone-100">
          {products.map((pr) => (
            <div key={pr.id} className="py-3 flex items-center justify-between gap-2 text-xs">
              <div>
                <p className="font-semibold text-stone-900">{pr.name}</p>
                <p className="text-stone-500">
                  {pr.category} • ₹{pr.price} / {pr.unit}
                </p>
              </div>
              <button
                onClick={() => toggleStock(pr.id)}
                className={`px-3 py-1 rounded-full font-semibold transition ${
                  pr.inStock
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {pr.inStock ? 'In Stock' : 'Out of Stock'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
