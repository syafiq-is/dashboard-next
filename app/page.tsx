import { ChartAreaLegend } from "./components/ChartAreaLegend";
import { ChartBarMultiple } from "./components/ChartBarMultiple";
import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";

export default function Home() {
  return (
    <div className="flex">
      <Sidebar activeTab="dashboard" />

      <div className="w-full">
        <TopBar />
        <main className="min-h-screen bg-gray-100 p-10 flex-1">
          <div>
            {/* Header */}
            <div>
              <span className="text-gray-400">Pages / </span>
              <span>Dashboard</span>
            </div>
            <h1 className="font-bold mb-6 mt-2">Dashboard</h1>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              {/* Card 1 */}
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow">
                <div>
                  <h2 className="text-gray-500 text-sm font-medium">
                    Total Sales
                  </h2>
                  <p className="text-2xl font-bold mt-2">$24,890</p>
                  <p className="text-green-600 text-sm mt-1">
                    ▲ 12% from last week
                  </p>
                </div>
                <div className="w-12 h-12 flex justify-center items-center rounded-2xl bg-teal-500 text-white">
                  <span className="material-symbols-outlined">finance</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow">
                <div>
                  <h2 className="text-gray-500 text-sm font-medium">
                    Active Users
                  </h2>
                  <p className="text-2xl font-bold mt-2">1,284</p>
                  <p className="text-green-600 text-sm mt-1">
                    ▲ 5% from yesterday
                  </p>
                </div>
                <div className="w-12 h-12 flex justify-center items-center rounded-2xl bg-teal-500 text-white">
                  <span className="material-symbols-outlined">person</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow">
                <div>
                  <h2 className="text-gray-500 text-sm font-medium">
                    Pending Orders
                  </h2>
                  <p className="text-2xl font-bold mt-2">32</p>
                  <p className="text-red-600 text-sm mt-1">▼ 3% this week</p>
                </div>
                <div className="w-12 h-12 flex justify-center items-center rounded-2xl bg-teal-500 text-white">
                  <span className="material-symbols-outlined">
                    inactive_order
                  </span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow">
                <div>
                  <h2 className="text-gray-500 text-sm font-medium">Revenue</h2>
                  <p className="text-2xl font-bold mt-2">$5,400</p>
                  <p className="text-green-600 text-sm mt-1">▲ 9% this month</p>
                </div>
                <div className="w-12 h-12 flex justify-center items-center rounded-2xl bg-teal-500 text-white">
                  <span className="material-symbols-outlined">
                    finance_mode
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Grid (wider sections) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
              <ChartAreaLegend />
              <ChartBarMultiple />

              <div className="bg-white p-6 rounded-2xl shadow">
                <h2 className="font-semibold mb-4">Recent Activity</h2>
                <ul className="space-y-3 text-sm text-gray-600">
                  <li>🟢 Order #1234 completed</li>
                  <li>🔵 New user registered</li>
                  <li>🟡 Payment pending for invoice #431</li>
                  <li>🟣 New comment on product page</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 rounded-2xl mt-6">
              <div className="col-span-4">
                {/* Main Table Section */}
                <div className="bg-white rounded-2xl shadow overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">Sales List</h2>
                    <button className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-teal-600">
                      + Add Sale
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-600">
                      <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                        <tr>
                          <th className="px-6 py-3">Order ID</th>
                          <th className="px-6 py-3">Customer</th>
                          <th className="px-6 py-3">Date</th>
                          <th className="px-6 py-3">Amount</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            id: "#1001",
                            customer: "John Doe",
                            date: "2025-10-01",
                            amount: "$1,200.00",
                            status: "Completed",
                          },
                          {
                            id: "#1002",
                            customer: "Jane Smith",
                            date: "2025-10-02",
                            amount: "$850.00",
                            status: "Pending",
                          },
                          {
                            id: "#1003",
                            customer: "Michael Lee",
                            date: "2025-10-05",
                            amount: "$2,000.00",
                            status: "Cancelled",
                          },
                          {
                            id: "#1004",
                            customer: "Sarah Tan",
                            date: "2025-10-10",
                            amount: "$760.00",
                            status: "Completed",
                          },
                        ].map((sale, i) => (
                          <tr
                            key={i}
                            className="border-b border-gray-100 hover:bg-gray-50 transition"
                          >
                            <td className="px-6 py-4 font-medium text-gray-900">
                              {sale.id}
                            </td>
                            <td className="px-6 py-4">{sale.customer}</td>
                            <td className="px-6 py-4">{sale.date}</td>
                            <td className="px-6 py-4 font-semibold">
                              {sale.amount}
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-3 py-1 text-xs rounded-full font-medium ${
                                  sale.status === "Completed"
                                    ? "bg-green-100 text-green-700"
                                    : sale.status === "Pending"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {sale.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <button className="text-blue-600 hover:underline">
                                View
                              </button>
                              <button className="text-red-600 hover:underline">
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
