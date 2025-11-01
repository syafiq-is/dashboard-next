"use client";
import { redirect } from "next/navigation";
import { useState } from "react";

function login() {
  redirect("/");
}

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="h-screen flex justify-center items-center bg-gray-100">
      <form
        action={login}
        className="flex flex-col bg-white px-10 py-12 rounded-xl w-sm gap-5 border border-gray-200 shadow sm:min-w-lg"
      >
        <h1 className="text-center text-2xl font-bold text-teal-800">
          <span className="text-teal-500 font-black mr-2">MY</span>DASHBOARD
        </h1>
        <p className="text-center text-gray-500 mb-5">Welcome back</p>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="p-3 border border-gray-300 rounded"
        />

        {/* Password with toggle */}
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Password"
            className="p-3 border border-gray-300 rounded w-full pr-10"
          />

          <span
            className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer select-none"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "visibility_off" : "visibility"}
          </span>
        </div>

        {/* Remember Me + Forgot Password */}
        <div className="flex justify-between text-sm">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              id="rememberMe"
              className="mr-2 accent-teal-500"
            />
            Remember me
          </label>

          <a href="#" className="text-blue-500 hover:underline">
            Forgot Password
          </a>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="p-3 bg-teal-500 text-white rounded font-bold mt-5 hover:bg-teal-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}
