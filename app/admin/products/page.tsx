"use client";

import { useState, useEffect, useCallback } from "react";
import { getProducts, deleteProduct, updateStock } from "../actions";
import { ProductForm } from "@/components/admin/product-form";
import { Plus, Pencil, Trash2, Package } from "lucide-react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image_url: string;
  colors: string[];
  sizes: string[];
  stock_s: number;
  stock_m: number;
  stock_l: number;
  stock_xl: number;
  stock_xxl: number;
  ar_enabled: boolean;
  featured: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);
  const [stockEdit, setStockEdit] = useState<string | null>(null);
  const [stockValues, setStockValues] = useState<Record<string, number>>({});

  const load = useCallback(async () => {
    const data = await getProducts();
    setProducts(data as Product[]);
  }, []);

  useEffect(() => { load(); }, [load]);

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    await deleteProduct(id);
    load();
  }

  function startStockEdit(p: Product) {
    setStockEdit(p.id);
    setStockValues({ S: p.stock_s, M: p.stock_m, L: p.stock_l, XL: p.stock_xl, XXL: p.stock_xxl });
  }

  async function saveStock(id: string) {
    await updateStock(id, stockValues);
    setStockEdit(null);
    load();
  }

  function getTotalStock(p: Product) {
    return p.stock_s + p.stock_m + p.stock_l + p.stock_xl + p.stock_xxl;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold text-white">Products</h1>
        <button onClick={() => { setEditProduct(null); setShowForm(true); }} className="bg-[#ff3366] hover:bg-[#ff1a55] text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Product</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Category</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Price</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Stock</th>
                <th className="text-right px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-neutral-800 flex-shrink-0 relative">
                        <Image src={p.image_url || "/images/product-jacket.jpg"} alt={p.name} fill className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{p.name}</p>
                        <div className="flex gap-2 mt-1">
                          {p.ar_enabled && <span className="text-[10px] px-1.5 py-0.5 bg-blue-500/10 text-blue-400 rounded">AR</span>}
                          {p.featured && <span className="text-[10px] px-1.5 py-0.5 bg-amber-500/10 text-amber-400 rounded">Featured</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-400 capitalize">{p.category}</td>
                  <td className="px-6 py-4 text-sm text-white font-medium">${Number(p.price).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    {stockEdit === p.id ? (
                      <div className="flex items-center gap-2">
                        {["S", "M", "L", "XL", "XXL"].map((s) => (
                          <div key={s} className="text-center">
                            <span className="text-[10px] text-neutral-500 block">{s}</span>
                            <input
                              type="number"
                              min="0"
                              value={stockValues[s] || 0}
                              onChange={(e) => setStockValues(prev => ({ ...prev, [s]: parseInt(e.target.value) || 0 }))}
                              className="w-12 bg-neutral-800 border border-neutral-700 rounded px-1 py-1 text-white text-xs text-center focus:outline-none focus:border-[#ff3366]"
                            />
                          </div>
                        ))}
                        <button onClick={() => saveStock(p.id)} className="text-xs bg-[#ff3366] text-white px-2 py-1 rounded ml-2">Save</button>
                        <button onClick={() => setStockEdit(null)} className="text-xs text-neutral-500 hover:text-white">Cancel</button>
                      </div>
                    ) : (
                      <button onClick={() => startStockEdit(p)} className="text-sm text-neutral-400 hover:text-white transition-colors">
                        <span className={getTotalStock(p) < 10 ? "text-amber-400" : ""}>{getTotalStock(p)} total</span>
                        <span className="text-xs text-neutral-600 ml-2">
                          S:{p.stock_s} M:{p.stock_m} L:{p.stock_l} XL:{p.stock_xl}
                        </span>
                      </button>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => { setEditProduct(p); setShowForm(true); }} className="p-2 text-neutral-500 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-neutral-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-16 text-center">
                    <Package className="w-12 h-12 text-neutral-700 mx-auto mb-3" />
                    <p className="text-neutral-500">No products yet</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showForm && (
        <ProductForm
          product={editProduct}
          onClose={() => setShowForm(false)}
          onSaved={load}
        />
      )}
    </div>
  );
}
