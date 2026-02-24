import { getOrders } from "../actions";
import { ShoppingCart } from "lucide-react";

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-white mb-8">Orders</h1>

      <div className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-neutral-800">
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Order ID</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Payment</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Total</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-4 text-xs font-medium text-neutral-500 uppercase tracking-wider">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {orders.map((o: Record<string, unknown>) => (
                <tr key={o.id as string} className="hover:bg-neutral-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-white font-mono">{(o.id as string).slice(0, 8)}...</td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-white">{(o.customer_name as string) || "Guest"}</p>
                    <p className="text-xs text-neutral-500">{(o.customer_email as string) || ""}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-neutral-300">{(o.payment_method as string) || "N/A"}</p>
                    <p className="text-xs text-neutral-500">{(o.payment_provider as string) || ""}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-white font-medium">${Number(o.total || 0).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                      o.status === "completed" ? "bg-green-500/10 text-green-400" :
                      o.status === "pending" ? "bg-amber-500/10 text-amber-400" :
                      "bg-neutral-800 text-neutral-400"
                    }`}>
                      {(o.status as string) || "pending"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-neutral-400">
                    {new Date(o.created_at as string).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-16 text-center">
                    <ShoppingCart className="w-12 h-12 text-neutral-700 mx-auto mb-3" />
                    <p className="text-neutral-500">No orders yet</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
