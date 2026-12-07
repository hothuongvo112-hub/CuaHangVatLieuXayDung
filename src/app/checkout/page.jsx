
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const CART_KEY = "vlxd_cart";
const money = (value) =>
  Number(value || 0).toLocaleString("vi-VN") + "đ";

export default function CheckoutPage() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [payment, setPayment] = useState("COD");

  const [customer, setCustomer] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    note: "",
  });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      setItems(Array.isArray(saved) ? saved : []);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  const total = items.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const changeCustomer = (event) => {
    setCustomer({
      ...customer,
      [event.target.name]: event.target.value,
    });
  };

  const submitOrder = async (event) => {
    event.preventDefault();

    if (items.length === 0) {
      alert("Giỏ hàng của bạn đang trống!");
      router.push("/cart");
      return;
    }

    if (!/^[0-9]{10,11}$/.test(customer.phone.trim())) {
      alert("Vui lòng nhập số điện thoại hợp lệ!");
      return;
    }

    setLoading(true);

    try {
      const guestId =
        localStorage.getItem("vlxd_guest_id") ||
        (() => {
          const id = "guest-" + crypto.randomUUID();
          localStorage.setItem("vlxd_guest_id", id);
          return id;
        })();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-guest-id": guestId,
          },
          body: JSON.stringify({
            customer,
            items: items.map((item) => ({
              productId: String(item.id),
              quantity: Number(item.quantity || 1),
            })),
            paymentMethod: payment,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Không thể tạo đơn hàng");
      }

      if (payment === "ONLINE") {
        if (data.paymentUrl) {
          window.location.href = data.paymentUrl;
          return;
        }

        alert(
          "Đơn hàng đã được tạo. Cổng thanh toán online chưa được tích hợp."
        );
      } else {
        alert("Đặt hàng thành công! Mã đơn: " + (data.order?.orderCode || ""));
      }

      localStorage.removeItem(CART_KEY);
      router.push("/");
    } catch (error) {
      alert(error.message || "Có lỗi xảy ra khi đặt hàng");
    } finally {
      setLoading(false);
    }
  };

  if (!ready) return <main className="checkout-page">Đang tải...</main>;

  return (
    <main className="checkout-page">
      <div className="checkout-container">
        <div className="cart-breadcrumb">
          <Link href="/">Trang chủ</Link> /{" "}
          <Link href="/cart">Giỏ hàng</Link> / Thanh toán
        </div>

        <h1>Thanh toán đơn hàng</h1>
        <p className="cart-subtitle">
          Vui lòng nhập thông tin nhận hàng của bạn.
        </p>

        {items.length === 0 ? (
          <div className="cart-empty">
            <h2>Không có sản phẩm để thanh toán</h2>
            <Link href="/" className="cart-primary-btn">
              Quay lại mua hàng
            </Link>
          </div>
        ) : (
          <form className="checkout-layout" onSubmit={submitOrder}>
            <section className="checkout-form">
              <div className="checkout-card">
                <h2>Thông tin người nhận</h2>

                <label>Họ và tên *</label>
                <input
                  name="fullName"
                  value={customer.fullName}
                  onChange={changeCustomer}
                  placeholder="Nhập họ tên người nhận"
                  required
                />

                <label>Số điện thoại *</label>
                <input
                  name="phone"
                  value={customer.phone}
                  onChange={changeCustomer}
                  placeholder="Nhập số điện thoại"
                  inputMode="numeric"
                  required
                />

                <label>Email</label>
                <input
                  name="email"
                  type="email"
                  value={customer.email}
                  onChange={changeCustomer}
                  placeholder="example@gmail.com"
                />

                <label>Địa chỉ nhận hàng *</label>
                <textarea
                  name="address"
                  value={customer.address}
                  onChange={changeCustomer}
                  placeholder="Số nhà, đường, phường/xã, tỉnh/thành phố"
                  rows={3}
                  required
                />

                <label>Ghi chú đơn hàng</label>
                <textarea
                  name="note"
                  value={customer.note}
                  onChange={changeCustomer}
                  placeholder="Ghi chú về thời gian giao hàng..."
                  rows={2}
                />
              </div>

              <div className="checkout-card">
                <h2>Phương thức thanh toán</h2>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={payment === "COD"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <span>
                    <strong>Thanh toán khi nhận hàng (COD)</strong>
                    <small>Thanh toán khi nhận được vật liệu</small>
                  </span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="payment"
                    value="ONLINE"
                    checked={payment === "ONLINE"}
                    onChange={(e) => setPayment(e.target.value)}
                  />
                  <span>
                    <strong>Thanh toán online</strong>
                    <small>Chuyển sang cổng thanh toán khi được tích hợp</small>
                  </span>
                </label>
              </div>
            </section>

            <aside className="checkout-card checkout-summary">
              <h2>Đơn hàng của bạn</h2>

              {items.map((item) => (
                <div className="checkout-product" key={item.id}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.quantity || 1} × {money(item.price)}
                    </small>
                  </div>
                  <strong>
                    {money(Number(item.price || 0) * Number(item.quantity || 1))}
                  </strong>
                </div>
              ))}

              <div className="cart-summary-total">
                <span>Tổng tiền hàng</span>
                <strong>{money(total)}</strong>
              </div>

              <p className="cart-note">
                Phí vận chuyển sẽ được xác nhận sau khi tiếp nhận đơn hàng.
              </p>

              <button
                className="cart-primary-btn"
                type="submit"
                disabled={loading}
              >
                {loading ? "ĐANG XỬ LÝ..." : "XÁC NHẬN ĐẶT HÀNG"}
              </button>

              <Link href="/cart" className="cart-continue">
                ← Quay lại giỏ hàng
              </Link>
            </aside>
          </form>
        )}
      </div>
    </main>
  );
}
