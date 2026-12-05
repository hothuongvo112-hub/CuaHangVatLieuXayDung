"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Trash2, ArrowLeft, ArrowRight } from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window === "undefined") return [];

    try {
      const savedCart = JSON.parse(
        localStorage.getItem("vortex_cart") || "[]"
      );
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });

  const [loading] = useState(false);

  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    if (!price) return 0;

    return Number(String(price).replace(/[^0-9]/g, "")) || 0;
  };

  const formatPrice = (price) =>
    Number(price).toLocaleString("vi-VN") + "đ";

  const saveCart = (updatedCart) => {
    setCartItems(updatedCart);
    localStorage.setItem("vortex_cart", JSON.stringify(updatedCart));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) return;

    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQty } : item
    );

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    saveCart(updatedCart);
  };

  const totalQuantity = cartItems.reduce(
    (sum, item) => sum + Number(item.quantity || 1),
    0
  );

  const totalPrice = cartItems.reduce(
    (sum, item) =>
      sum + parsePrice(item.price) * Number(item.quantity || 1),
    0
  );

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f4f4]">
        <p className="font-medium text-zinc-500">
          Đang tải giỏ hàng...
        </p>
      </div>
    );
  }

  return (
  <main className="min-h-[70vh] bg-[#f5f5f5] py-8 text-zinc-900 sm:py-12">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">

      {/* Tiêu đề */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
            Vortex Gaming
          </p>
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            Giỏ hàng
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Quản lý sản phẩm và kiểm tra đơn hàng của bạn.
          </p>
        </div>

        <Link
          href="/products"
          className="rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold transition hover:border-red-600 hover:text-red-600"
        >
          ← Tiếp tục mua sắm
        </Link>
      </div>

      {/* Trạng thái */}
      {!signedIn && (
        <div className="mb-4 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-600">
          Đăng nhập để đồng bộ giỏ hàng giữa các lần truy cập.
        </div>
      )}

      {saving && (
        <p className="mb-4 text-sm text-zinc-500">
          Đang lưu giỏ hàng…
        </p>
      )}

      {error && (
        <p className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {!cartItems.length ? (
        /* Giỏ hàng trống */
        <section className="rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-3xl">
            🛒
          </div>

          <h2 className="mt-5 text-xl font-bold">
            Giỏ hàng của bạn đang trống
          </h2>

          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
            Hãy khám phá các sản phẩm gaming và thêm những món
            đồ bạn yêu thích vào giỏ hàng.
          </p>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-lg bg-red-600 px-7 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Khám phá sản phẩm
          </Link>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-12">

          {/* Danh sách sản phẩm */}
          <section className="space-y-4 lg:col-span-8">
            <div className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white px-5 py-4 shadow-sm">
              <h2 className="font-bold">Sản phẩm trong giỏ hàng</h2>

              <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                {cartItems.reduce(
                  (sum, item) => sum + item.quantity,
                  0
                )}{" "}
                sản phẩm
              </span>
            </div>

            {cartItems.map((item) => (
              <article
                key={item.variantId || item.id}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:p-5">

                  {/* Hình ảnh */}
                  <Link
                    href={`/products/${item.productId || item.id}`}
                    className="flex h-28 w-full shrink-0 items-center justify-center rounded-lg border border-zinc-100 bg-zinc-50 p-2 sm:w-28"
                  >
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={item.name}
                        unoptimized
                        width={100}
                        height={100}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <span className="text-xs text-zinc-400">
                        Chưa có ảnh
                      </span>
                    )}
                  </Link>

                  {/* Thông tin sản phẩm */}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-zinc-500">
                      {item.category}
                      {item.label ? ` · ${item.label}` : ""}
                    </p>

                    <Link
                      href={`/products/${item.productId || item.id}`}
                      className="mt-1 block text-lg font-bold leading-snug transition hover:text-red-600"
                    >
                      {item.name}
                    </Link>

                    <p className="mt-2 text-xs text-zinc-500">
                      SKU: {item.sku || "—"}
                    </p>

                    <p className="mt-3 text-xl font-black text-red-600">
                      {money(item.price)}
                    </p>
                  </div>

                  {/* Xóa sản phẩm */}
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() =>
                      removeItem(item.variantId || item.id)
                    }
                    className="self-end text-sm font-medium text-zinc-400 transition hover:text-red-600 disabled:opacity-50 sm:self-start"
                  >
                    Xóa
                  </button>
                </div>

                {/* Điều chỉnh số lượng */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 bg-zinc-50 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-zinc-600">
                      Số lượng
                    </span>

                    <div className="flex items-center overflow-hidden rounded-lg border border-zinc-300 bg-white">
                      <button
                        type="button"
                        aria-label="Giảm số lượng"
                        disabled={saving || item.quantity <= 1}
                        onClick={() =>
                          updateQuantity(
                            item.variantId || item.id,
                            item.quantity - 1
                          )
                        }
                        className="h-10 w-10 text-lg font-bold transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        −
                      </button>

                      <span className="min-w-10 border-x border-zinc-200 px-2 text-center text-sm font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        aria-label="Tăng số lượng"
                        disabled={saving || item.quantity >= 99}
                        onClick={() =>
                          updateQuantity(
                            item.variantId || item.id,
                            item.quantity + 1
                          )
                        }
                        className="h-10 w-10 text-lg font-bold transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-zinc-500">
                      Thành tiền
                    </p>
                    <p className="font-bold text-zinc-900">
                      {money(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* Tóm tắt đơn hàng */}
          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm lg:sticky lg:top-24">
              <div className="bg-[#151515] px-6 py-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-red-500">
                  Vortex Gaming
                </p>
                <h2 className="mt-1 text-xl font-bold">
                  Tóm tắt đơn hàng
                </h2>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">
                    Số lượng sản phẩm
                  </span>
                  <strong>
                    {cartItems.reduce(
                      (sum, item) => sum + item.quantity,
                      0
                    )}
                  </strong>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                  <span className="text-zinc-500">
                    Tạm tính
                  </span>
                  <strong>{money(total)}</strong>
                </div>

                <div className="my-5 border-t border-dashed border-zinc-300" />

                <div className="flex items-center justify-between gap-3">
                  <span className="font-bold">
                    Tổng tạm tính
                  </span>
                  <strong className="text-2xl font-black text-red-600">
                    {money(total)}
                  </strong>
                </div>

                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  Giá cuối cùng được xác nhận tại bước thanh toán.
                </p>

                <Link
                  href="/checkout"
                  className="mt-6 flex w-full items-center justify-center rounded-lg bg-red-600 px-4 py-3.5 text-center font-bold text-white transition hover:bg-red-700"
                >
                  Tiến hành thanh toán →
                </Link>

                <Link
                  href="/products"
                  className="mt-4 block text-center text-sm font-semibold text-zinc-500 transition hover:text-red-600"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  </main>
);
}
