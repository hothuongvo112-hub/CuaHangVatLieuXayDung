"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Truck, CheckCircle2 } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems] = useState(() => {
    if (typeof window === "undefined") return [];

    try {
      const savedCart = JSON.parse(localStorage.getItem("vortex_cart") || "[]");
      return Array.isArray(savedCart) ? savedCart : [];
    } catch {
      return [];
    }
  });
  const [isSuccess, setIsSuccess] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    note: "",
    paymentMethod: "cod",
  });

  useEffect(() => {
   if (typeof window !== "undefined" && (!cartItems || cartItems.length === 0)) {
      router.push("/cart");
    }
  }, [cartItems, router]);

  const parsePrice = (price) => {
    if (typeof price === "number") return price;
    if (!price) return 0;
    return Number(String(price).replace(/[^0-9]/g, "")) || 0;
  };

  const formatPrice = (price) => Number(price).toLocaleString("vi-VN") + "đ";

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + parsePrice(item.price) * Number(item.quantity || 1),
    0
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();

    // Validate cơ bản
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Vui lòng điền đầy đủ các thông tin bắt buộc (*)");
      return;
    }

    // Xử lý logic đặt hàng ở đây (Ví dụ gửi API lên server)
    console.log("Đơn hàng đã đặt:", { customer: formData, items: cartItems, total: totalPrice });

    // Xóa giỏ hàng sau khi đặt thành công
    localStorage.removeItem("vortex_cart");
    setIsSuccess(true);
  };

  // Màn hình hiển thị khi đặt hàng thành công
  if (isSuccess) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f4f4f4] px-5">
        <div className="max-w-md w-full rounded-sm border border-zinc-200 bg-white p-8 text-center shadow-lg">
          <CheckCircle2 className="mx-auto text-green-500" size={64} />
          <h2 className="mt-4 text-2xl font-black text-zinc-900">ĐẶT HÀNG THÀNH CÔNG!</h2>
          <p className="mt-2 text-sm text-zinc-600">
            Cảm ơn bạn đã lựa chọn <strong>VORTEX</strong>. Mã đơn hàng của bạn đã được ghi nhận, chúng tôi sẽ liên hệ sớm nhất để xác nhận giao hàng.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 w-full rounded-sm bg-red-600 py-3 text-sm font-bold text-white transition hover:bg-red-700"
          >
            Quay lại trang chủ
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f4f4] py-10 text-zinc-900">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Link
          href="/cart"
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 hover:text-red-600 transition"
        >
          <ArrowLeft size={18} />
          Quay lại giỏ hàng
        </Link>

        <h1 className="text-2xl font-black tracking-tight sm:text-3xl uppercase">Thanh toán đơn hàng</h1>
        <p className="mt-1 text-xs font-semibold text-red-600">Vui lòng kiểm tra lại thông tin nhận hàng và sản phẩm</p>

        <form onSubmit={handleSubmitOrder} className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          
          {/* THÔNG TIN GIAO HÀNG & PHƯƠNG THỨC */}
          <div className="space-y-6 lg:col-span-7">
            
            {/* Địa chỉ nhận hàng */}
            <div className="rounded-sm border border-zinc-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-bold uppercase tracking-wide border-b border-zinc-100 pb-2">
                1. Thông tin người nhận
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1">Họ và tên *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nhập tên người nhận hàng"
                    className="w-full rounded-sm border border-zinc-300 p-3 text-sm focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-600 mb-1">Số điện thoại *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Số điện thoại liên hệ"
                      className="w-full rounded-sm border border-zinc-300 p-3 text-sm focus:border-red-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-600 mb-1">Email (Không bắt buộc)</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Ví dụ: name@gmail.com"
                      className="w-full rounded-sm border border-zinc-300 p-3 text-sm focus:border-red-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1">Địa chỉ nhận hàng *</label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                    className="w-full rounded-sm border border-zinc-300 p-3 text-sm focus:border-red-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1">Ghi chú đơn hàng</label>
                  <textarea
                    name="note"
                    rows="3"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Lưu ý cho shipper hoặc yêu cầu khác..."
                    className="w-full rounded-sm border border-zinc-300 p-3 text-sm focus:border-red-500 focus:outline-none resize-none"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Phương thức thanh toán */}
            <div className="rounded-sm border border-zinc-200 bg-white p-5 shadow-sm">
              <h3 className="mb-4 text-base font-bold uppercase tracking-wide border-b border-zinc-100 pb-2">
                2. Phương thức thanh toán
              </h3>
              <div className="space-y-3">
                <label className={`flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition ${formData.paymentMethod === "cod" ? "border-red-600 bg-red-50/30" : "border-zinc-200"}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleInputChange}
                    className="accent-red-600 h-4 w-4"
                  />
                  <Truck size={20} className="text-zinc-600" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Thanh toán khi nhận hàng (COD)</p>
                    <p className="text-xs text-zinc-500">Trả tiền mặt khi đơn vị vận chuyển giao tới nhà bạn.</p>
                  </div>
                </label>

                <label className={`flex cursor-pointer items-center gap-3 rounded-sm border p-4 transition ${formData.paymentMethod === "bank" ? "border-red-600 bg-red-50/30" : "border-zinc-200"}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === "bank"}
                    onChange={handleInputChange}
                    className="accent-red-600 h-4 w-4"
                  />
                  <CreditCard size={20} className="text-zinc-600" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Chuyển khoản ngân hàng qua mã QR</p>
                    <p className="text-xs text-zinc-500">Quét mã QR và chuyển khoản nhanh qua ứng dụng ngân hàng.</p>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* ĐƠN HÀNG RÚT GỌN */}
          <div className="lg:col-span-5">
            <div className="sticky top-6 rounded-sm border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="mt-4 max-h-[300px] overflow-y-auto divide-y divide-zinc-100 pr-1">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 py-3">
                    <div className="h-12 w-12 shrink-0 border border-zinc-100 p-1 flex items-center justify-center bg-white">
                      <Image src={item.image} alt={item.name} width={48} height={48} className="h-full w-full object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="line-clamp-1 text-xs font-bold text-zinc-800">{item.name}</h4>
                      <p className="text-xs text-zinc-500">Số lượng: {item.quantity || 1}</p>
                    </div>
                    <span className="text-sm font-bold text-zinc-900 shrink-0">
                      {formatPrice(parsePrice(item.price) * (item.quantity || 1))}
                    </span>
                  </div>
                ))}
              </div>

              {/* Total Box */}
              <div className="mt-4 space-y-3 border-t border-zinc-100 pt-4 text-sm text-zinc-600">
                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span className="font-bold text-zinc-800">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Giao hàng:</span>
                  <span className="font-bold text-green-600">Miễn phí</span>
                </div>
                <div className="flex items-baseline justify-between border-t border-zinc-100 pt-3">
                  <span className="text-base font-bold text-zinc-900">Tổng cộng:</span>
                  <span className="text-xl font-black text-red-600">{formatPrice(totalPrice)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-sm bg-red-600 py-4 text-center text-sm font-bold text-white shadow-md transition hover:bg-red-700"
              >
                Xác nhận đặt hàng
              </button>
            </div>
          </div>

        </form>
      </div>
    </main>
  );
}