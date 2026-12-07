
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CART_KEY = "vlxd_cart";

const money = (value) =>
  Number(value || 0).toLocaleString("vi-VN") + "đ";

export default function CartPage() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
      setItems(Array.isArray(saved) ? saved : []);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    }
  }, [items, ready]);

  const updateQuantity = (id, amount) => {
    setItems((current) =>
      current.map((item) =>
        String(item.id) === String(id)
          ? { ...item, quantity: Math.max(1, Number(item.quantity || 1) + amount) }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((current) =>
      current.filter((item) => String(item.id) !== String(id))
    );
  };

  const total = items.reduce(
    (sum, item) =>
      sum + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  if (!ready) return <main className="cart-page">Đang tải giỏ hàng...</main>;

  return (
    <main className="cart-page">
      <div className="cart-container">
        <div className="cart-breadcrumb">
          <Link href="/">Trang chủ</Link> / Giỏ hàng
        </div>

        <h1>Giỏ hàng của bạn</h1>
        <p className="cart-subtitle">
          Kiểm tra sản phẩm trước khi tiến hành đặt hàng.
        </p>

        {items.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Giỏ hàng đang trống</h2>
            <p>Hãy chọn những sản phẩm vật liệu xây dựng bạn cần nhé!</p>
            <Link href="/" className="cart-primary-btn">
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-products">
              <div className="cart-table-heading">
                <span>Sản phẩm ({items.length})</span>
                <button
                  className="cart-clear"
                  onClick={() => setItems([])}
                >
                  Xóa tất cả
                </button>
              </div>

              {items.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div className="cart-item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      <span>🧱</span>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>Đơn vị: {item.unit || "m²"}</p>
                    <strong>{money(item.price)}</strong>

                    <div className="cart-item-actions">
                      <div className="cart-quantity">
                        <button onClick={() => updateQuantity(item.id, -1)}>
                          −
                        </button>
                        <span>{item.quantity || 1}</span>
                        <button onClick={() => updateQuantity(item.id, 1)}>
                          +
                        </button>
                      </div>

                      <button
                        className="cart-remove"
                        onClick={() => removeItem(item.id)}
                      >
                        Xóa
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    {money(Number(item.price || 0) * Number(item.quantity || 1))}
                  </div>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Tổng đơn hàng</h2>
              <div className="cart-summary-row">
                <span>Tạm tính</span>
                <strong>{money(total)}</strong>
              </div>
              <div className="cart-summary-row">
                <span>Phí vận chuyển</span>
                <span>Liên hệ xác nhận</span>
              </div>
              <div className="cart-summary-total">
                <span>Tổng tiền hàng</span>
                <strong>{money(total)}</strong>
              </div>
              <p className="cart-note">
                Phí vận chuyển sẽ được xác nhận theo địa chỉ giao hàng.
              </p>
              <Link href="/checkout" className="cart-primary-btn">
                TIẾN HÀNH THANH TOÁN
              </Link>
              <Link href="/" className="cart-continue">
                ← Tiếp tục mua hàng
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
