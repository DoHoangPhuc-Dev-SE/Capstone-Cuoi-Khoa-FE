
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getAccessToken, getStoredUser, clearAuthStorage } from "@/lib/authStorage";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Kiểm tra trạng thái đăng nhập và cập nhật thông tin người dùng khi đường dẫn thay đổi.
    const token = getAccessToken();
    const storedUser = getStoredUser();
    const loggedIn = Boolean(token || storedUser);
    setIsLoggedIn(loggedIn);
    setUser(storedUser?.user || storedUser || null);
  }, [pathname]);

  const handleLogout = () => {
    // Xóa thông tin đăng nhập, cập nhật giao diện và chuyển về trang đăng nhập.
    clearAuthStorage();
    setIsLoggedIn(false);
    setUser(null);
    router.push("/login");
  };

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-3xl font-bold text-gray-900">
          fiverr<span className="text-green-600">.</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-gray-700 md:flex">
          <Link href="/jobs" className="hover:text-green-600">
            Explore
          </Link>
          <Link href="/jobs" className="hover:text-green-600">
            Services
          </Link>
          <Link href="/seller" className="hover:text-green-600">
            Become a Seller
          </Link>
        </nav>

        <div className="flex items-center gap-3 text-sm font-semibold">
          {isLoggedIn ? (
            <>
              <span className="rounded-md bg-gray-100 px-3 py-2 text-gray-800">
                {user?.name || user?.email || "Account"}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 transition hover:border-red-500 hover:text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-md bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                className="rounded-md border border-gray-900 px-4 py-2 text-gray-900 transition hover:bg-gray-900 hover:text-white"
              >
                Join
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
