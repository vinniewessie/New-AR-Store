"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getProfile() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  return data;
}

export async function getProducts() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createProduct(formData: FormData) {
  const supabase = await createClient();
  const product = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: parseFloat(formData.get("price") as string),
    category: formData.get("category") as string,
    image_url: formData.get("image_url") as string || "/images/product-jacket.jpg",
    colors: JSON.parse(formData.get("colors") as string || "[]"),
    sizes: JSON.parse(formData.get("sizes") as string || "[]"),
    stock_s: parseInt(formData.get("stock_s") as string || "0"),
    stock_m: parseInt(formData.get("stock_m") as string || "0"),
    stock_l: parseInt(formData.get("stock_l") as string || "0"),
    stock_xl: parseInt(formData.get("stock_xl") as string || "0"),
    stock_xxl: parseInt(formData.get("stock_xxl") as string || "0"),
    ar_enabled: formData.get("ar_enabled") === "true",
    featured: formData.get("featured") === "true",
  };
  const { error } = await supabase.from("products").insert(product);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath("/");
}

export async function updateProduct(id: string, formData: FormData) {
  const supabase = await createClient();
  const product = {
    name: formData.get("name") as string,
    description: formData.get("description") as string,
    price: parseFloat(formData.get("price") as string),
    category: formData.get("category") as string,
    image_url: formData.get("image_url") as string,
    colors: JSON.parse(formData.get("colors") as string || "[]"),
    sizes: JSON.parse(formData.get("sizes") as string || "[]"),
    stock_s: parseInt(formData.get("stock_s") as string || "0"),
    stock_m: parseInt(formData.get("stock_m") as string || "0"),
    stock_l: parseInt(formData.get("stock_l") as string || "0"),
    stock_xl: parseInt(formData.get("stock_xl") as string || "0"),
    stock_xxl: parseInt(formData.get("stock_xxl") as string || "0"),
    ar_enabled: formData.get("ar_enabled") === "true",
    featured: formData.get("featured") === "true",
    updated_at: new Date().toISOString(),
  };
  const { error } = await supabase.from("products").update(product).eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath("/");
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath("/");
}

export async function updateStock(id: string, stocks: Record<string, number>) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").update({
    stock_s: stocks.S ?? 0,
    stock_m: stocks.M ?? 0,
    stock_l: stocks.L ?? 0,
    stock_xl: stocks.XL ?? 0,
    stock_xxl: stocks.XXL ?? 0,
    updated_at: new Date().toISOString(),
  }).eq("id", id);
  if (error) throw error;
  revalidatePath("/admin/products");
  revalidatePath("/");
}

export async function getOrders() {
  const supabase = await createClient();
  const { data, error } = await supabase.from("orders").select("*, order_items(*)").order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getDashboardStats() {
  const supabase = await createClient();
  const { data: products } = await supabase.from("products").select("*");
  const { data: orders } = await supabase.from("orders").select("total, status");
  
  const totalProducts = products?.length || 0;
  const totalOrders = orders?.length || 0;
  const totalRevenue = orders?.reduce((sum, o) => sum + parseFloat(o.total || "0"), 0) || 0;
  
  const lowStock = products?.filter(p => {
    const totalStock = (p.stock_s || 0) + (p.stock_m || 0) + (p.stock_l || 0) + (p.stock_xl || 0) + (p.stock_xxl || 0);
    return totalStock < 10;
  }).length || 0;

  return { totalProducts, totalOrders, totalRevenue, lowStock };
}
