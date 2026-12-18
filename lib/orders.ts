export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

export type Order = {
  id: string;
  customer: string;
  email: string;
  product: string;
  quantity: number;
  total: number;
  status: OrderStatus;
  date: string;
};

const customers = [
  "Ava Thompson", "Liam Carter", "Sophia Nguyen", "Noah Patel",
  "Mia Rodriguez", "Ethan Kim", "Isabella Garcia", "Lucas Brown",
  "Amelia Wilson", "Mason Lee", "Harper Davis", "Logan Martinez",
];
const products = [
  { name: "Wireless Headphones", price: 129 },
  { name: "Mechanical Keyboard", price: 89 },
  { name: "USB-C Hub", price: 49 },
  { name: "Laptop Stand", price: 59 },
  { name: "Webcam HD", price: 79 },
  { name: "Ergonomic Chair", price: 299 },
  { name: "Monitor Light Bar", price: 99 },
  { name: "Desk Mat", price: 39 },
];
const statuses: OrderStatus[] = ["pending", "paid", "shipped", "delivered", "cancelled"];

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function getOrders(): Order[] {
  const rand = seeded(42);
  const orders: Order[] = [];
  for (let i = 0; i < 120; i++) {
    const customer = customers[Math.floor(rand() * customers.length)];
    const product = products[Math.floor(rand() * products.length)];
    const quantity = 1 + Math.floor(rand() * 3);
    const daysAgo = Math.floor(rand() * 30);
    const base = new Date("2026-12-17T12:00:00Z");
    const date = new Date(base);
    date.setDate(date.getDate() - daysAgo);
    orders.push({
      id: `ORD-${1000 + i}`,
      customer,
      email: customer.toLowerCase().replace(" ", ".") + "@example.com",
      product: product.name,
      quantity,
      total: product.price * quantity,
      status: statuses[Math.floor(rand() * statuses.length)],
      date: date.toISOString().slice(0, 10),
    });
  }
  return orders.sort((a, b) => b.date.localeCompare(a.date));
}