import Image from "next/image";
import Link from "next/link";

export default function Sidebar({ activeTab }: { activeTab: string }) {
  return (
    <aside className="sticky top-0 h-screen w-80 p-5 bg-white shrink-0 hidden md:block">
      <h1 className="p-2 text-2xl font-bold text-teal-800 mb-10 mt-2">
        <span className="text-teal-500 font-black mr-2">MY</span>DASHBOARD
      </h1>

      <ul className="space-y-2">
        <li className="">
          <Link
            href="/"
            className={`p-2 flex items-center font-semibold ${
              activeTab === "dashboard" ? "text-black" : "text-gray-400"
            }`}
          >
            <span
              className={`material-symbols-outlined mr-5 ${
                activeTab === "dashboard" ? "text-teal-500" : "text-gray-400"
              }`}
            >
              home
            </span>
            Dashboard
          </Link>
        </li>
        <li className="">
          <Link
            href="/users"
            className={`p-2 flex items-center font-semibold  ${
              activeTab === "users" ? "text-black" : "text-gray-400"
            }`}
          >
            <span
              className={`material-symbols-outlined mr-5  ${
                activeTab === "users" ? "text-teal-500" : "text-gray-400"
              }`}
            >
              person
            </span>
            Users
          </Link>
        </li>
      </ul>

      <p className="p-2 mb-3 mt-10 font-bold">MORE</p>
      <ul className="space-y-2">
        <li className="">
          <Link
            href="/settings"
            className={`p-2 flex items-center font-semibold  ${
              activeTab === "settings" ? "text-black" : "text-gray-400"
            }`}
          >
            <span
              className={`material-symbols-outlined mr-5  ${
                activeTab === "settings" ? "text-teal-500" : "text-gray-400"
              }`}
            >
              settings
            </span>
            Settings
          </Link>
        </li>
        <li className="">
          <Link
            href="/login"
            className="p-2 flex items-center font-semibold text-red-500"
          >
            <span className="material-symbols-outlined mr-5 text-red-500">
              logout
            </span>
            Log out
          </Link>
        </li>
      </ul>

      <div className="p-5 bg-teal-500 rounded-2xl mt-5 text-white">
        <h1 className="font-bold">Need Help?</h1>
        <p>Please ask our customer service.</p>

        <button className="bg-white text-black font-semibold w-full rounded-xl p-2 mt-5">
          Customer Service
        </button>
      </div>
    </aside>
  );
}
