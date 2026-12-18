"use client";

import { useState } from "react";
import type { Order, OrderStatus } from "@/lib/orders";

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-yellow-400/10 text-yellow-300",
  paid: "bg-blue-400/10 text-blue-300",
  shipped: "bg-purple-400/10 text-purple-300",
  delivered: "bg-emerald-400/10 text-emerald-300",
  cancelled: "bg-red-400/10 text-red-300",
};

const PAGE_SIZE = 10;

export default function OrdersTable({ orders }: { orders: Order[] }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");
  const [sortDesc, setSortDesc] = useState(true);
  const [page, setPage] = useState(1);

  const filtered = orders
    .filter((o) => status === "ALL" || o.status === status)
    .filter(
      (o) =>
        o.customer.toLowerCase().includes(search.toLowerCase()) ||
        o.id.toLowerCase().includes(search.toLowerCase()) ||
        o.product.toLowerCase().includes(search.toLowerCase()),
    )
    .sort((a, b) => (sortDesc ? b.total - a.total : a.total - b.total));

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-3">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search customer, order, product..."
          className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 outline-none focus:border-emerald-400"
        />
        {["ALL", "pending", "paid", "shipped", "delivered", "cancelled"].map(
          (s) => (
            <button
              key={s}
              onClick={() => {
                setStatus(s);
                setPage(1);
              }}
              className={
                status === s
                  ? "cursor-pointer rounded-full bg-emerald-400 px-4 py-2 font-medium capitalize text-zinc-950"
                  : "cursor-pointer rounded-full border border-zinc-700 px-4 py-2 capitalize hover:border-zinc-400"
              }
            >
              {s}
            </button>
          ),
        )}
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl border border-zinc-800">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-800 text-zinc-400">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Product</th>
              <th className="p-4">Date</th>
              <th className="p-4">Status</th>
              <th
                className="cursor-pointer p-4 text-right"
                onClick={() => setSortDesc(!sortDesc)}
              >
                Total {sortDesc ? "↓" : "↑"}
              </th>
            </tr>
          </thead>
          <tbody>
            {pageRows.map((o) => (
              <tr
                key={o.id}
                className="border-b border-zinc-900 hover:bg-zinc-900/50"
              >
                <td className="p-4 font-medium">{o.id}</td>
                <td className="p-4">{o.customer}</td>
                <td className="p-4 text-zinc-400">
                  {o.product} × {o.quantity}
                </td>
                <td className="p-4 text-zinc-400">{o.date}</td>
                <td className="p-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium capitalize ${statusStyles[o.status]}`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="p-4 text-right font-semibold">
                  ${o.total.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {pageRows.length === 0 && (
          <p className="p-6 text-zinc-400">No orders match.</p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-zinc-400">
        <p>
          {filtered.length} orders · page {safePage} of {pageCount}
        </p>
        <div className="flex gap-2">
          <button
            disabled={safePage <= 1}
            onClick={() => setPage(safePage - 1)}
            className="cursor-pointer rounded-lg border border-zinc-700 px-4 py-2 disabled:opacity-40"
          >
            Prev
          </button>
          <button
            disabled={safePage >= pageCount}
            onClick={() => setPage(safePage + 1)}
            className="cursor-pointer rounded-lg border border-zinc-700 px-4 py-2 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
