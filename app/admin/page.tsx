import { getDashboardStats } from "./actions";
import { Package, ShoppingCart, DollarSign, AlertTriangle } from "lucide-react";

export default async function AdminDashboard() {
  const stats = await getDashboardStats();

  const cards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, color: "bg-blue-500/10 text-blue-400" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingCart, color: "bg-green-500/10 text-green-400" },
    { label: "Revenue", value: `$${stats.totalRevenue.toFixed(2)}`, icon: DollarSign, color: "bg-[#ff3366]/10 text-[#ff3366]" },
    { label: "Low Stock Items", value: stats.lowStock, icon: AlertTriangle, color: "bg-amber-500/10 text-amber-400" },
  ];

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-white mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.label} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-neutral-400">{card.label}</span>
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-3xl font-bold text-white">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-neutral-900 border border-neutral-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <a href="/admin/products" className="bg-[#ff3366] hover:bg-[#ff1a55] text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors">
            Manage Products
          </a>
          <a href="/admin/orders" className="bg-neutral-800 hover:bg-neutral-700 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors border border-neutral-700">
            View Orders
          </a>
        </div>
      </div>
    </div>
  );
}
