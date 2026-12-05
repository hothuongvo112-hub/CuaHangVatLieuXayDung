"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Truck, CheckCircle2, ShieldCheck, Ticket } from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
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
    try {
      const savedCart = JSON.parse(localStorage.getItem("vortex_cart") || "[]");
      if (!savedCart || savedCart.length === 0) {
        router.push("/cart");
        return;
      }
      setCartItems(savedCart);
    } catch {
      router.push("/cart");
    }
    setLoading(false);
  }, [router]);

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
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Vui lòng điền đầy đủ các thông tin giao hàng bắt buộc (*)");
      return;
    }
    // Xóa giỏ hàng sau khi đặt thành công
    localStorage.removeItem("vortex_cart");
    setIsSuccess(true);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f4f4]">
        <div className="text-center">
          <div className="mb-2 h-8 w-8 animate-spin rounded-full border-4 border-red-600 border-t-transparent mx-auto"></div>
          <p className="font-semibold text-zinc-500 text-sm">Đang tải thông tin thanh toán...</p>
        </div>
      </div>
    );
  }

  if (isSuccess) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f4f4f4] px-5">
        <div className="max-w-md w-full rounded-md border border-zinc-200 bg-white p-8 text-center shadow-lg">
          <CheckCircle2 className="mx-auto text-green-500 animate-bounce" size={64} />
          <h2 className="mt-4 text-2xl font-black text-zinc-900 tracking-tight">ĐẶT HÀNG THÀNH CÔNG!</h2>
          <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
            Hệ thống <strong>VORTEX GAMING</strong> đã ghi nhận đơn hàng của bạn. Chúng tôi sẽ liên hệ qua số điện thoại <strong>{formData.phone}</strong> để xác nhận trong ít phút.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 w-full rounded-md bg-red-600 py-3 text-sm font-bold text-white transition hover:bg-red-700 shadow-md shadow-red-600/20"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f4f4f4] py-8 text-zinc-900 antialiased">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        
        {/* Điều hướng */}
        <Link
          href="/cart"
          className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-zinc-500 hover:text-red-600 transition uppercase tracking-wider"
        >
          <ArrowLeft size={16} />
          Quay lại giỏ hàng
        </Link>

        {/* Tiêu đề trang kiểu Haloshop */}
        <div className="border-b border-zinc-200 pb-4 mb-8">
          <h1 className="text-2xl font-black tracking-tight text-zinc-900 uppercase sm:text-3xl">
            Thanh toán đơn hàng
          </h1>
          <p className="mt-1 text-xs text-zinc-500 font-medium">
            Hoàn tất các bước cuối cùng để sở hữu siêu phẩm gaming của bạn
          </p>
        </div>

        <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          
          {/* CỘT TRÁI: THÔNG TIN KHÁCH HÀNG & PHƯƠNG THỨC THANH TOÁN */}
          <div className="space-y-6 lg:col-span-7">
            
            {/* 1. Thông tin giao hàng */}
            <div className="rounded-md border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-100 pb-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">1</span>
                Thông tin giao hàng
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1.5">Họ và tên người nhận <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Nhập đầy đủ họ và tên"
                    className="w-full rounded-md border border-zinc-300 p-3 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition bg-zinc-50/50"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-600 mb-1.5">Số điện thoại <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="Số điện thoại nhận hàng"
                      className="w-full rounded-md border border-zinc-300 p-3 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition bg-zinc-50/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-zinc-600 mb-1.5">Địa chỉ Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="để nhận thông báo đơn hàng (nếu có)"
                      className="w-full rounded-md border border-zinc-300 p-3 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition bg-zinc-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1.5">Địa chỉ nhận hàng <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/thành phố"
                    className="w-full rounded-md border border-zinc-300 p-3 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition bg-zinc-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-zinc-600 mb-1.5">Ghi chú đơn hàng</label>
                  <textarea
                    name="note"
                    rows="3"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Lưu ý về thời gian giao hàng, hướng dẫn tìm nhà..."
                    className="w-full rounded-md border border-zinc-300 p-3 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none transition bg-zinc-50/50 resize-none"
                  ></textarea>
                </div>
              </div>
            </div>

            {/* 2. Phương thức thanh toán chuẩn Haloshop */}
            <div className="rounded-md border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-zinc-900 flex items-center gap-2 border-b border-zinc-100 pb-3">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white">2</span>
                Phương thức thanh toán
              </h3>
              
              <div className="space-y-3">
                <label className={`flex cursor-pointer items-start gap-4 rounded-md border p-4 transition ${formData.paymentMethod === "cod" ? "border-red-600 bg-red-50/10" : "border-zinc-200 hover:bg-zinc-50"}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === "cod"}
                    onChange={handleInputChange}
                    className="accent-red-600 h-4 w-4 mt-1"
                  />
                  <Truck size={20} className="text-zinc-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Thanh toán khi giao hàng (COD)</p>
                    <p className="text-xs text-zinc-500 mt-0.5">Bạn sẽ thanh toán bằng tiền mặt khi nhận được hàng từ shipper.</p>
                  </div>
                </label>
<label className={`flex cursor-pointer items-start gap-4 rounded-md border p-4 transition ${formData.paymentMethod === "bank" ? "border-red-600 bg-red-50/10" : "border-zinc-200 hover:bg-zinc-50"}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === "bank"}
                    onChange={handleInputChange}
                    className="accent-red-600 h-4 w-4 mt-1"
                  />
                  <CreditCard size={20} className="text-zinc-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900">Chuyển khoản Ngân hàng (Mã QR Auto)</p>
                    <p className="text-xs text-zinc-500 mt-0.5">Quét mã QR bằng ứng dụng Mobile Banking để thanh toán nhanh chóng, an toàn.</p>
                  </div>
                </label>
              </div>
            </div>

          </div>

          {/* CỘT PHẢI: GIỎ HÀNG RÚT GỌN & TỔNG TIỀN */}
          <div className="lg:col-span-5">
            <div className="sticky top-6 rounded-md border border-zinc-200 bg-white p-6 shadow-sm">
              <h3 className="border-b border-zinc-200 pb-3 text-sm font-black uppercase tracking-wider text-zinc-900">
                Đơn hàng của bạn
              </h3>

              {/* Danh sách thiết bị dạng gọn - Sử dụng <img> thường tránh lỗi domain */}
              <div className="mt-2 max-h-[280px] overflow-y-auto divide-y divide-zinc-100 pr-1 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 py-3.5">
                    <div className="h-14 w-14 shrink-0 rounded border border-zinc-200 p-1 flex items-center justify-center bg-white">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="h-full w-full object-contain" 
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="line-clamp-2 text-xs font-bold text-zinc-800 leading-tight">{item.name}</h4>
                      <p className="text-[11px] font-semibold text-zinc-400 mt-1">Số lượng: {item.quantity || 1}</p>
                    </div>
                    <span className="text-sm font-black text-zinc-900 shrink-0">
                      {formatPrice(parsePrice(item.price) * (item.quantity || 1))}
                    </span>
                  </div>
                ))}
              </div>

              {/* Nhập mã giảm giá (Giao diện giống Haloshop) */}
              <div className="mt-4 border-t border-zinc-200 pt-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={16} />
                    <input
                      type="text"
                      placeholder="Nhập mã giảm giá / quà tặng"
                      className="w-full rounded-md border border-zinc-300 py-2.5 pl-9 pr-3 text-xs focus:border-red-500 focus:outline-none transition uppercase font-semibold"
                    />
                  </div>
                  <button type="button" className="rounded-md bg-zinc-800 px-4 py-2.5 text-xs font-bold text-white hover:bg-zinc-900 transition">
                    Áp dụng
                  </button>
                </div>
              </div>

              {/* Tính toán chi phí đơn hàng */}
              <div className="mt-5 space-y-3 border-t border-zinc-200 pt-4 text-xs font-medium text-zinc-600">
                <div className="flex justify-between">
                  <span>Tạm tính hệ thống:</span>
                  <span className="font-bold text-zinc-900">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí xử lý & Vận chuyển:</span>
                  <span className="font-bold text-green-600 uppercase tracking-wider">Miễn phí</span>
                </div>
                
                {/* Tổng tiền chung cuộc */}
                <div className="flex items-baseline justify-between border-t border-zinc-200 pt-4">
                  <span className="text-sm font-bold text-zinc-900">Tổng tiền thanh toán:</span>
                  <span className="text-2xl font-black text-red-600 tracking-tight">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>

              {/* Nút Đặt Hàng */}
              <button
                type="submit"
                className="mt-6 w-full rounded-md bg-red-600 py-4 text-center text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-red-600/10 transition hover:bg-red-700 active:scale-[0.99]"
              >
                Xác nhận đặt hàng
              </button>

              {/* Cam kết bảo mật */}
              <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-zinc-400 font-medium">
                <ShieldCheck size={14} className="text-green-600" />
                <span>Thông tin thanh toán được bảo mật 100%</span>
              </div>

            </div>
          </div>

        </form>
      </div>
    </main>
  );
}
