
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAccessToken, getStoredUser, clearAuthStorage } from "@/lib/authStorage";

export default function HeroSection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Lấy thông tin đăng nhập đã lưu để xác định trạng thái người dùng.
    const token = getAccessToken();
    const storedUser = getStoredUser();
    const currentUser = storedUser?.user || storedUser || null;

    setIsLoggedIn(Boolean(token || currentUser));
    setUserName(currentUser?.name || currentUser?.email || "");
  }, []);

  function handleLogout() {
    // Xóa thông tin đăng nhập và cập nhật giao diện sau khi đăng xuất.
    clearAuthStorage();
    setIsLoggedIn(false);
    setUserName("");
  }

  return (
    <section className="relative bg-[#12332b] px-4 py-24 text-white sm:px-6">
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2 sm:top-6 sm:right-6 sm:gap-3">
        {isLoggedIn ? (
          <>
            <span className="rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-[#12332b] shadow-md sm:px-4 sm:text-sm">
              {userName || "Account"}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-white/40 bg-[#12332b]/80 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:border-red-400 hover:text-red-300 sm:px-4 sm:text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-lg border border-white/50 bg-[#12332b]/80 px-3 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white hover:text-[#12332b] sm:px-4 sm:text-sm"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-green-500 px-3 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-green-600 sm:px-4 sm:text-sm"
            >
              Register
            </Link>
          </>
        )}
      </div>

      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Find the right freelance service for your business
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-200">
          Connect with talented freelancers and turn your ideas into reality.
        </p>

        <div className="mt-8 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="What service are you looking for today?"
            className="min-w-0 flex-1 rounded-lg bg-white px-5 py-4 text-gray-900 outline-none"
          />

          <button
            type="button"
            className="rounded-lg bg-green-500 px-8 py-4 font-semibold text-white transition hover:bg-green-600"
          >
            Search
          </button>
        </div>

        <p className="mt-6 text-sm text-gray-300">
          Popular: Website Design · Logo Design · SEO · Video Editing
        </p>
      </div>
    </section>
  );
}
