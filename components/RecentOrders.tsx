const orders = [
  {
    id: "#ORD-1001",
    customer: "John Carter",
    amount: "$120",
    status: "Paid",
  },
  {
    id: "#ORD-1002",
    customer: "Sarah Lee",
    amount: "$90",
    status: "Pending",
  },
  {
    id: "#ORD-1003",
    customer: "Alex Morgan",
    amount: "$250",
    status: "Paid",
  },
  {
    id: "#ORD-1004",
    customer: "Emma Wilson",
    amount: "$180",
    status: "Failed",
  },
];

export default function RecentOrders() {
  return (
    <div className="mt-8 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          Recent Orders
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Latest customer transactions
        </p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 p-4 dark:border-white/10 dark:bg-white/5"
          >
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">
                {order.customer}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {order.id}
              </p>
            </div>

            <div className="text-right">
              <p className="font-bold text-gray-900 dark:text-white">
                {order.amount}
              </p>

              <span
                className={`mt-1 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                  order.status === "Paid"
                    ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                    : order.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400"
                    : "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400"
                }`}
              >
                {order.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}