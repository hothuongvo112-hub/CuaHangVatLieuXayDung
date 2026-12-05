"use client";

import { useState } from "react";
import AuthLayout from "../../components/auth/AuthLayout";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password) {
      setMessage("Vui lòng nhập email và mật khẩu.");
      return;
    }

    setMessage(
      "Giao diện demo: chức năng đăng nhập chưa kết nối máy chủ."
    );
  }

  return (
    <AuthLayout
      title="Đăng nhập"
      subtitle="Chào mừng bạn quay lại Vortex Gaming."
      image="https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85"
      promoTitle="Trở lại chiến trường."
      promoDescription="Đăng nhập để tiếp tục hành trình, theo dõi đơn hàng và quản lý bộ sưu tập yêu thích."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold">
            Email hoặc số điện thoại
          </label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập email hoặc số điện thoại"
            className="w-full rounded-md border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold">
            Mật khẩu
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu"
            className="w-full rounded-md border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-zinc-500">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 accent-red-600"
            />
            Ghi nhớ đăng nhập
          </label>

          <a
            href="/forgot-password"
            className="font-semibold text-red-600 hover:text-red-700"
          >
            Quên mật khẩu?
          </a>
        </div>

        {message && (
          <p
            role="status"
            className="rounded-md bg-red-50 p-3 text-sm text-red-600"
          >
            {message}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-md bg-red-600 py-3.5 text-sm font-bold text-white transition hover:bg-red-700"
        >
          ĐĂNG NHẬP
        </button>

        <p className="text-center text-sm text-zinc-500">
          Chưa có tài khoản?{" "}
          <a href="/register" className="font-semibold text-red-600">
            Đăng ký ngay
          </a>
        </p>
      </form>
    </AuthLayout>
  );
}