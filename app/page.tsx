import { getOrders } from "@/lib/orders";
import RevenueChart from "./RevenueChart";
import OrdersTable from "./OrdersTable";

export default function Home() {
  const orders = getOrders();
  const paid = orders.filter((o) => o.status !== "cancelled");
  const revenue = paid.reduce((sum, o) => sum + o.total, 0);
  const aov = paid.length ? revenue / paid.length : 0;

  const byDate = new Map<string, number>();
  for (const o of paid) byDate.set(o.date, (byDate.get(o.date) ?? 0) + o.total);
  const chartData = [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, rev]) => ({ date: date.slice(5), revenue: rev }));

  const kpis = [
    { label: "Revenue (30d)", value: `$${revenue.toLocaleString()}` },
    { label: "Orders", value: String(orders.length) },
    { label: "Avg order value", value: `$${aov.toFixed(2)}` },
    {
      label: "Cancelled",
      value: String(orders.filter((o) => o.status === "cancelled").length),
    },
  ];

  return (
    <main className="mx-auto min-h-screen max-w-6xl p-8">
      <h1 className="text-4xl font-bold">Orders Dashboard</h1>
      <p className="mt-2 text-zinc-400">Last 30 days of store activity.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl border border-zinc-800 p-5">
            <p className="text-sm text-zinc-400">{k.label}</p>
            <p className="mt-1 text-3xl font-bold">{k.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <RevenueChart data={chartData} />
      </div>
      <OrdersTable orders={orders} />
    </main>
  );
}
