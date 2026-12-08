"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getAccessToken, getStoredUser, clearAuthStorage } from "@/lib/authStorage";

export default function HeroSection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const token = getAccessToken();
    const storedUser = getStoredUser();
    const userObj = storedUser?.user || storedUser || null;
    setIsLoggedIn(Boolean(token || userObj));
    setUserName(userObj?.name || userObj?.email || "");
  }, []);

  const handleLogout = () => {
    clearAuthStorage();
    setIsLoggedIn(false);
    setUserName("");
  };

  return (
    <section className="relative bg-[#12332b] px-6 py-24 text-white">
      {/* Cụm nút đứng yên ở góc trên cùng bên phải đầu trang */}
      <div className="absolute top-6 right-6 z-20 flex items-center gap-3">
        {isLoggedIn ? (
          <>
            <span className="rounded-lg bg-white/95 px-4 py-2 text-sm font-semibold text-[#12332b] shadow-md">
              {userName || "Đã đăng nhập"}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-white/40 bg-[#12332b]/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-red-400 hover:text-red-300"
            >
              Đăng xuất
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-lg border border-white/50 bg-[#12332b]/80 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-[#12332b]"
            >
              Đăng nhập
            </Link>
            <Link
              href="/register"
              className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-green-600"
            >
              Đăng ký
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

        {/* Search bar */}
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

        {/* Popular searches */}
        <p className="mt-6 text-sm text-gray-300">
          Popular: Website Design · Logo Design · SEO · Video Editing
        </p>
      </div>
    </section>
  );
}