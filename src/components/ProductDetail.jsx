
"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Minus, ArrowLeft } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("vi-VN").format(value) + "đ";

export default function ProductDetail({
  product,
  onBack,
  onAddToCart,
  
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const discount = product.oldPrice
    ? Math.round(
      ((product.oldPrice - product.price) / product.oldPrice) * 100
    )
    : 0;
const handleAddToCart = (product, quantity) => {
  try {
    const cart = JSON.parse(
      localStorage.getItem("vlxd_cart") || "[]"
    );

    const existingIndex = cart.findIndex(
      (item) => String(item.id) === String(product.id)
    );

    if (existingIndex !== -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price,
        unit: product.unit,
        quantity: quantity,
      });
    }

    localStorage.setItem("vlxd_cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Đã thêm sản phẩm vào giỏ hàng!");
  } catch (error) {
    console.error("Lỗi thêm giỏ hàng:", error);
    alert("Không thể thêm sản phẩm vào giỏ hàng!");
  }
};
  return (
    <main className="detail-page">
      <div className="detail-container">

        <button className="detail-back" onClick={onBack}>
          <ArrowLeft size={18} />
          Quay lại cửa hàng
        </button>

        <div className="detail-breadcrumb">
          Trang chủ / {product.category} / {product.name}
        </div>

        <div className="detail-main">

          <div className="detail-gallery">
            <div className="detail-main-image">
              <span className="detail-tag">{product.tag}</span>
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="detail-info">
            <span className="detail-category">
              {product.category}
            </span>

            <h1>{product.name}</h1>

            <div className="detail-code">
              Mã sản phẩm: VLXD-
              {String(product.id).padStart(4, "0")}
            </div>

            <div className="detail-price">
              <strong>{money(product.price)}</strong>
              {product.oldPrice > product.price && (
                <>
                  <del>{money(product.oldPrice)}</del>
                  <span>-{discount}%</span>
                </>
              )}
            </div>

            <div className="detail-unit">
              Đơn vị tính: <strong>{product.unit}</strong>
            </div>

            <div className="detail-description">
              <h3>Mô tả sản phẩm</h3>
              <p>
                {product.name} thuộc danh mục {product.category}.
                Sản phẩm phù hợp cho các công trình xây dựng,
                ốp lát và trang trí nội thất.
              </p>
            </div>

            <div className="detail-specifications">
              <h3>Thông số sản phẩm</h3>

              <div>
                <span>Tên sản phẩm</span>
                <strong>{product.name}</strong>
              </div>

              <div>
                <span>Danh mục</span>
                <strong>{product.category}</strong>
              </div>

              <div>
                <span>Đơn vị tính</span>
                <strong>{product.unit}</strong>
              </div>

              <div>
                <span>Tình trạng</span>
                <strong className="detail-stock">Còn hàng</strong>
              </div>
            </div>

            <div className="detail-quantity">
              <span>Số lượng:</span>

              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus size={16} />
              </button>

              <strong>{quantity}</strong>

              <button onClick={() => setQuantity(quantity + 1)}>
                <Plus size={16} />
              </button>
            </div>

           <div className="detail-actions">
  <button
    className="detail-add-cart"
    onClick={() => {
      if (onAddToCart) {
        onAddToCart(product, quantity);
      } else {
        alert("Chức năng thêm giỏ hàng chưa được kết nối!");
      }
    }}
  >
    <ShoppingCart size={19} />
    THÊM VÀO GIỎ
  </button>

            <button
              className="detail-buy"
              onClick={() => onAddToCart(product, quantity)}
            >
              MUA NGAY
            </button>
          </div>

          <div className="detail-benefits">
            <p>✓ Giao hàng tận công trình</p>
            <p>✓ Cam kết chất lượng</p>
            <p>✓ Hỗ trợ tư vấn khách hàng</p>
          </div>
        </div>
      </div>

      <section className="detail-bottom">
        <h2>Chi tiết sản phẩm</h2>
        <p>
          VLXD STORE chuyên cung cấp gạch men, gạch bóng kính,
          gạch ốp lát và thiết bị vệ sinh chất lượng.
        </p>
      </section>

    </div>
    </main >
  );
}
