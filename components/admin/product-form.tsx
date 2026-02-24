"use client";

import { useState } from "react";
import { createProduct, updateProduct } from "@/app/admin/actions";
import { X, Loader2 } from "lucide-react";

interface ProductFormProps {
  product?: Record<string, unknown> | null;
  onClose: () => void;
  onSaved: () => void;
}

export function ProductForm({ product, onClose, onSaved }: ProductFormProps) {
  const [loading, setLoading] = useState(false);
  const [colorsInput, setColorsInput] = useState(
    product ? (product.colors as string[])?.join(", ") || "" : ""
  );
  const [sizesInput, setSizesInput] = useState(
    product ? (product.sizes as string[])?.join(", ") || "" : "S, M, L, XL"
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    form.set("colors", JSON.stringify(colorsInput.split(",").map(s => s.trim()).filter(Boolean)));
    form.set("sizes", JSON.stringify(sizesInput.split(",").map(s => s.trim()).filter(Boolean)));
    form.set("ar_enabled", form.get("ar_enabled") ? "true" : "false");
    form.set("featured", form.get("featured") ? "true" : "false");

    try {
      if (product) {
        await updateProduct(product.id as string, form);
      } else {
        await createProduct(form);
      }
      onSaved();
      onClose();
    } catch {
      alert("Failed to save product");
    }
    setLoading(false);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-neutral-900 border border-neutral-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-6 border-b border-neutral-800">
          <h2 className="font-serif text-xl font-bold text-white">
            {product ? "Edit Product" : "New Product"}
          </h2>
          <button onClick={onClose} className="text-neutral-500 hover:text-white"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Product Name</label>
              <input name="name" defaultValue={(product?.name as string) || ""} required className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Description</label>
              <textarea name="description" defaultValue={(product?.description as string) || ""} rows={3} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366] resize-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Price ($)</label>
              <input name="price" type="number" step="0.01" defaultValue={(product?.price as number) || ""} required className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Category</label>
              <select name="category" defaultValue={(product?.category as string) || "men"} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]">
                <option value="men">Men</option>
                <option value="women">Women</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Image URL</label>
              <input name="image_url" defaultValue={(product?.image_url as string) || ""} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]" placeholder="/images/product-name.jpg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Colors (comma separated)</label>
              <input value={colorsInput} onChange={(e) => setColorsInput(e.target.value)} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]" placeholder="Black, Navy, Red" />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1.5">Sizes (comma separated)</label>
              <input value={sizesInput} onChange={(e) => setSizesInput(e.target.value)} className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-[#ff3366]" placeholder="S, M, L, XL" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-3">Stock per Size</label>
            <div className="grid grid-cols-5 gap-3">
              {["S", "M", "L", "XL", "XXL"].map((size) => (
                <div key={size}>
                  <label className="block text-xs text-neutral-500 mb-1 text-center">{size}</label>
                  <input
                    name={`stock_${size.toLowerCase()}`}
                    type="number"
                    min="0"
                    defaultValue={
                      product ? (product[`stock_${size.toLowerCase()}` as keyof typeof product] as number) || 0 : 0
                    }
                    className="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:border-[#ff3366]"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="ar_enabled" defaultChecked={(product?.ar_enabled as boolean) || false} className="w-4 h-4 accent-[#ff3366]" />
              <span className="text-sm text-neutral-300">AR Enabled</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="featured" defaultChecked={(product?.featured as boolean) || false} className="w-4 h-4 accent-[#ff3366]" />
              <span className="text-sm text-neutral-300">Featured</span>
            </label>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="flex-1 bg-[#ff3366] hover:bg-[#ff1a55] text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : product ? "Update Product" : "Create Product"}
            </button>
            <button type="button" onClick={onClose} className="px-6 py-3 bg-neutral-800 hover:bg-neutral-700 text-white rounded-lg transition-colors border border-neutral-700">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
