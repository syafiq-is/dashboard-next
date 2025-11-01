import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function Users() {
  return (
    <div className="flex">
      <Sidebar activeTab="users" />

      <div className="w-full">
        <TopBar />
        <main className="min-h-screen bg-gray-100 p-10 flex-1">
          <div>
            {/* Header */}
            <div>
              <span className="text-gray-400">Pages / </span>
              <span>Users</span>
            </div>
            <h1 className="font-bold mb-6 mt-2">Users</h1>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
              <div className="col-span-4">
                {/* Main Table Section */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">User List</h2>
                    <button className="bg-teal-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
                      + Add User
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-600">
                      <thead className="bg-gray-50 text-gray-700 uppercase text-xs">
                        <tr>
                          <th className="px-6 py-3">Name</th>
                          <th className="px-6 py-3">Email</th>
                          <th className="px-6 py-3">Role</th>
                          <th className="px-6 py-3">Status</th>
                          <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            name: "John Doe",
                            email: "john@example.com",
                            role: "Admin",
                            status: "Active",
                          },
                          {
                            name: "Jane Smith",
                            email: "jane@example.com",
                            role: "Editor",
                            status: "Pending",
                          },
                          {
                            name: "Michael Lee",
                            email: "michael@example.com",
                            role: "User",
                            status: "Banned",
                          },
                          {
                            name: "Sarah Tan",
                            email: "sarah@example.com",
                            role: "User",
                            status: "Active",
                          },
                        ].map((user, i) => (
                          <tr
                            key={i}
                            className="border-b border-gray-100 hover:bg-gray-50 transition"
                          >
                            <td className="px-6 py-4 font-medium text-gray-900">
                              {user.name}
                            </td>
                            <td className="px-6 py-4">{user.email}</td>
                            <td className="px-6 py-4">{user.role}</td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-3 py-1 text-xs rounded-full font-medium ${
                                  user.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : user.status === "Pending"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <button className="text-blue-600 hover:underline">
                                Edit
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
