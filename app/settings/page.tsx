import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

export default function Settings() {
  return (
    <div className="flex">
      <Sidebar activeTab="settings" />

      <div className="w-full">
        <TopBar />
        <main className="min-h-screen bg-gray-100 p-10 flex-1">
          <div>
            {/* Header */}
            <div>
              <span className="text-gray-400">Pages / </span>
              <span>Settings</span>
            </div>
            <h1 className="font-bold mb-6 mt-2">Settings</h1>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
              {/* Account Info */}
              <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-1">
                <h2 className="text-lg font-semibold mb-4">
                  Account Information
                </h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-teal-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-600"
                  >
                    Save Changes
                  </button>
                </form>
              </div>

              {/* Preferences & Security */}
              <div className="bg-white rounded-2xl shadow-sm p-6 lg:col-span-2">
                <h2 className="text-lg font-semibold mb-4">Preferences</h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Theme
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500">
                      <option>Light</option>
                      <option>Dark</option>
                      <option>System</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-600 mb-1">
                      Language
                    </label>
                    <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500">
                      <option>English</option>
                      <option>German</option>
                      <option>Spanish</option>
                      <option>Indonesian</option>
                      <option>Chinese</option>
                    </select>
                  </div>

                  <div className="border-t pt-4 mt-6">
                    <h2 className="text-lg font-semibold mb-4">Security</h2>

                    <div className="flex items-center justify-between">
                      <span className="text-gray-700">
                        Two-Factor Authentication
                      </span>
                      <label className="inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-teal-500 after:content-[''] after:absolute after:w-5 after:h-5 after:bg-white after:rounded-full after:transition-all after:translate-x-1 peer-checked:after:translate-x-5"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <span className="text-gray-700">Login Alerts</span>
                      <label className="inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-teal-500 after:content-[''] after:absolute after:w-5 after:h-5 after:bg-white after:rounded-full after:transition-all after:translate-x-1 peer-checked:after:translate-x-5"></div>
                      </label>
                    </div>

                    <button
                      type="button"
                      className="mt-6 bg-red-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600"
                    >
                      Deactivate Account
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
