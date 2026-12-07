
"use client";
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  UserRound,
  Menu,
  Phone,
  Truck,
  ShieldCheck,
  Headphones,
  ChevronRight,
  Plus,
  Minus,
  X,
  Building2,
  Package,
  Zap,
  Grid3X3,
} from "lucide-react";

const categories = [
  { name: "Gạch men", icon: Grid3X3, count: "Nhiều kích thước" },
  { name: "Gạch bóng kính", icon: Building2, count: "Gạch cao cấp" },
  { name: "Gạch khổ lớn", icon: Package, count: "80x80 - 1m x 2m" },
  { name: "Gạch viền", icon: Grid3X3, count: "7x60 - 10x60" },
  { name: "Thiết bị vệ sinh", icon: Building2, count: "Đầy đủ thiết bị" },
  { name: "Sen vòi", icon: Zap, count: "Tay sen - vòi sen" },
  { name: "Bồn nước", icon: Package, count: "Nhiều dung tích" },
  { name: "Năng lượng mặt trời", icon: Zap, count: "Máy nước nóng" },
];


const products = [
  {
    id: 1,
    name: "Gạch men trắng vân đá 30x60",
    category: "Gạch men",
    price: 155000,
    oldPrice: 180000,
    unit: "m²",
    image: "https://images.openai.com/static-rsc-4/dB4i_KTr9VYK5EGS3PNMYxpst-Ey4wfHDPEcI2wXdsjuS9XHGiBgIYAvDdd2O0NYO6MndDygO83YUD6pZeyJCXcc6CVoP6wjT-lswGaKbkoyKxxFlg4E0howW1k5wk-eqz-OfcTTq9hsHOzPXIKatZ_ack3VhgIdyxfxMCxjVoMwhfBs0ZWxEfRF1duTyFlE?purpose=fullsize",
    tag: "BÁN CHẠY",
  },
  {
    id: 2,
    name: "Gạch bóng kính trắng vân marble 60x60",
    category: "Gạch bóng kính",
    price: 265000,
    oldPrice: 300000,
    unit: "m²",
    image: "https://image.made-in-china.com/202f0j00INBvfCFRLVbo/Affordable-Italy-Carrara-Design-Polished-60X60-Ceramic-Porcelain-Floor-Tile-Cost-Effective-Glossy.jpg",
    tag: "CAO CẤP",
  },
  {
    id: 3,
    name: "Gạch men ốp tường 25x50",
    category: "Gạch men",
    price: 145000,
    oldPrice: 170000,
    unit: "m²",
    image: "https://tilebazaar.com.au/cdn/shop/files/EV0802_be0f5500-dc53-4e5f-ba5c-e6a15ad9c45f.jpg?v=1741309506",
    tag: "PHỔ BIẾN",
  },
  {
    id: 4,
    name: "Gạch đá bóng kính khổ lớn 1m x 2m",
    category: "Gạch khổ lớn",
    price: 490000,
    oldPrice: 550000,
    unit: "m²",
    image: "https://www.wasserundsteine.de/media/image/product/4669/xl/naturstein-baumaterial-keramikplatte-colosseo-bressa_1~3.jpg",
    tag: "NỔI BẬT",
  },
  {
    id: 5,
    name: "Gạch men vân đá 40x80",
    category: "Gạch men",
    price: 225000,
    oldPrice: 260000,
    unit: "m²",
    image: "https://image.made-in-china.com/2f0j00wneCAEZrQVoW/-Fast-Selling-Rustic-Anti-Slip-60X60-Texture-Floor-Tile-Porcelain-for-Earthy-Character.jpg",
    tag: "MỚI",
  },
  {
    id: 6,
    name: "Gạch lát nền bóng kính 80x80",
    category: "Gạch bóng kính",
    price: 285000,
    oldPrice: 320000,
    unit: "m²",
    image: "https://image.made-in-china.com/202f0j00INBvfCFRLVbo/Affordable-Italy-Carrara-Design-Polished-60X60-Ceramic-Porcelain-Floor-Tile-Cost-Effective-Glossy.jpg",
    tag: "GIÁ TỐT",
  },
  {
    id: 7,
    name: "Gạch men vân đá 50x50",
    category: "Gạch men",
    price: 145000,
    oldPrice: 170000,
    unit: "m²",
    image: "https://tilebazaar.com.au/cdn/shop/files/EV0802_be0f5500-dc53-4e5f-ba5c-e6a15ad9c45f.jpg?v=1741309506",
    tag: "ƯU ĐÃI",
  },
  {
    id: 8,
    name: "Gạch viền trang trí 7x60",
    category: "Gạch viền",
    price: 65000,
    oldPrice: 80000,
    unit: "Thanh",
    image: "https://www.wasserundsteine.de/media/image/product/4669/xl/naturstein-baumaterial-keramikplatte-colosseo-bressa_1~3.jpg",
    tag: "TRANG TRÍ",
  },
  {
    id: 9,
    name: "Bồn cầu sứ vệ sinh cao cấp",
    category: "Thiết bị vệ sinh",
    price: 2850000,
    oldPrice: 3200000,
    unit: "Bộ",
    image: "https://pcm4.trplus.com.tw/1000x1000/sys-master/productImages/h58/hc0/12735492194334/000000000024022901-gallery-01-20260522190521011.jpg",
    tag: "BÁN CHẠY",
  },
  {
    id: 10,
    name: "Bộ vòi sen tắm nóng lạnh",
    category: "Sen vòi",
    price: 1250000,
    oldPrice: 1500000,
    unit: "Bộ",
    image: "https://www.elitebathroomware.co.nz/cdn/shop/files/grohebathroompackage-2.png?v=1772767253",
    tag: "CAO CẤP",
  },
  {
    id: 11,
    name: "Chậu lavabo sứ trắng",
    category: "Thiết bị vệ sinh",
    price: 950000,
    oldPrice: 1150000,
    unit: "Chiếc",
    image: "https://thietbivesinhinax.com.vn/upload/images/san-pham/INAX/Combo/6.png",
    tag: "MỚI",
  },
  {
    id: 12,
    name: "Bộ thiết bị vệ sinh cao cấp",
    category: "Thiết bị vệ sinh",
    price: 4500000,
    oldPrice: 5000000,
    unit: "Bộ",
    image: "https://thietbivesinhinax.com.vn/upload/images/san-pham/INAX/Combo/6.png",
    tag: "ƯU ĐÃI",
  },
];

const money = (value) =>
  new Intl.NumberFormat("vi-VN").format(value) + "đ";

export default function HomePage() {
  const [showSidebar, setShowSidebar] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const filteredProducts = products.filter((product) => {
    const matchName = product.name
      .toLowerCase()
      .includes(keyword.toLowerCase());

    const matchCategory =
      activeCategory === "Tất cả" ||
      product.category === activeCategory;

    return matchName && matchCategory;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);

      if (found) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const selectCategory = (categoryName) => {
    setActiveCategory(categoryName);
    setKeyword("");
    setShowSidebar(false);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const getCategoryCount = (categoryName) => {
    if (categoryName === "Tất cả") {
      return products.length;
    }

    return products.filter(
      (product) => product.category === categoryName
    ).length;
  };
  useEffect(() => {
    if (!showSidebar && !showCart) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowSidebar(false);
        setShowCart(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showSidebar, showCart]);
  return (
    <main className="site">
      {/* TOP BAR */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>🚚 Giao hàng tận công trình</span>
          <span>Vật liệu chính hãng - Giá tốt mỗi ngày</span>
          <span><Phone size={14} /> Hotline: 1900 6868</span>
        </div>
      </div>

      {/* HEADER */}
      <header className="header">
        <div className="container header-inner">
          <a href="/" className="brand">
            <div className="brand-icon">VL</div>
            <div>
              <strong>VLXD <span>STORE</span></strong>
              <small>VỮNG XÂY TƯƠNG LAI</small>
            </div>
          </a>

          <button
            type="button"
            className="menu-button"
            onClick={() => setShowSidebar(true)}
            aria-expanded={showSidebar}
            aria-controls="category-sidebar"
          >
            <Menu size={19} />
            Danh mục
          </button>

          <form
            className="search"
            onSubmit={(e) => {
              e.preventDefault();
              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <input
              placeholder="Bạn cần tìm vật liệu gì?"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button type="submit"><Search size={21} /></button>
          </form>

          <div className="header-actions">
            <a href="tel:19006868" className="header-link">
              <Phone size={22} />
              <span>Hỗ trợ</span>
            </a>

            <button className="header-link">
              <UserRound size={22} />
              <span>Tài khoản</span>
            </button>

            <button
              className="header-cart"
              onClick={() => setShowCart(true)}
            >
              <ShoppingCart size={23} />
              <span>Giỏ hàng</span>
              <b>{cartCount}</b>
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-inner">

          <div className="hero-content">
            <div className="hero-label">
              GẠCH MEN - THIẾT BỊ VỆ SINH CAO CẤP
            </div>

            <h1>
              KHÔNG GIAN SANG TRỌNG
              <br />
              <span>CHẤT LƯỢNG BỀN LÂU</span>
            </h1>

            <p>
              Chuyên cung cấp gạch men, gạch bóng kính, gạch ốp lát
              và thiết bị vệ sinh. Đa dạng mẫu mã, kích thước,
              giá cả cạnh tranh, giao hàng tận nơi.
            </p>

            <a href="#products" className="primary-button">
              KHÁM PHÁ SẢN PHẨM <ChevronRight size={19} />
            </a>

            <div className="hero-numbers">
              <div><strong>500+</strong><span>Mẫu gạch đẹp</span></div>
              <div><strong>100+</strong><span>Thiết bị vệ sinh</span></div>
              <div><strong>24/7</strong><span>Hỗ trợ khách hàng</span></div>
            </div>
          </div>

        </div>
      </section>

      {/* BENEFITS */}
      <section className="container benefits">
        <div className="benefit-item">
          <Truck />
          <div>
            <strong>Giao hàng tận nơi</strong>
            <span>Giao đến tận công trình</span>
          </div>
        </div>
        <div className="benefit-item">
          <ShieldCheck />
          <div>
            <strong>Chất lượng đảm bảo</strong>
            <span>Nguồn hàng đáng tin cậy</span>
          </div>
        </div>
        <div className="benefit-item">
          <Package />
          <div>
            <strong>Giá cả cạnh tranh</strong>
            <span>Nhiều ưu đãi hấp dẫn</span>
          </div>
        </div>
        <div className="benefit-item">
          <Headphones />
          <div>
            <strong>Hỗ trợ tận tâm</strong>
            <span>Tư vấn nhanh chóng</span>
          </div>
        </div>
      </section>

      {/* CATEGORY */}
      <section className="container category-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DANH MỤC SẢN PHẨM</span>
            <h2>Mua sắm theo danh mục</h2>
          </div>
          <span className="heading-note">Đa dạng vật liệu cho mọi công trình</span>
        </div>

        <div className="category-grid">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                className="category-card"
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.name);
                  document.getElementById("products")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
              >
                <div className="category-icon"><Icon size={30} /></div>
                <strong>{category.name}</strong>
                <span>{category.count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">LỰA CHỌN CỦA KHÁCH HÀNG</span>
              <h2>Sản phẩm nổi bật</h2>
            </div>
            <span className="heading-note">
              {filteredProducts.length} sản phẩm
            </span>
          </div>

          <div className="filter-list">
            {["Tất cả", ...categories.map((item) => item.name)].map((name) => (
              <button
                key={name}
                className={activeCategory === name ? "selected" : ""}
                onClick={() => setActiveCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="product-tag">{product.tag}</span>
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="product-info">
                    <span className="product-unit">{product.unit}</span>
                    <h3>{product.name}</h3>
                    <div className="price-row">
                      <strong>{money(product.price)}</strong>
                      <del>{money(product.oldPrice)}</del>
                    </div>
                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      <ShoppingCart size={17} />
                      THÊM VÀO GIỎ
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-products">
              Không tìm thấy sản phẩm phù hợp.
            </div>
          )}
        </div>
      </section>

      {/* PROMOTION */}
      <section className="container promotion">
        <div className="promotion-content">
          <span>GIẢI PHÁP CHO MỌI CÔNG TRÌNH</span>
          <h2>Chất lượng tạo nên giá trị bền vững</h2>
          <p>
            Liên hệ ngay với VLXD STORE để được tư vấn và nhận báo giá.
          </p>
          <a href="tel:19006868">LIÊN HỆ NGAY <ChevronRight size={18} /></a>
        </div>
        <div className="promotion-art">🏗️</div>
      </section>
      {/* CATEGORY SIDEBAR */}
      {/* CATEGORY SIDEBAR */}
      <div
        className={`sidebar-overlay ${showSidebar ? "sidebar-open" : ""}`}
        onClick={() => setShowSidebar(false)}
        aria-hidden="true"
      />

      <aside
        id="category-sidebar"
        className={`category-sidebar ${showSidebar ? "sidebar-open" : ""}`}
        aria-label="Danh mục sản phẩm"
        inert={!showSidebar}
      >
        {/* SIDEBAR HEADER */}
        <div className="sidebar-header">
          <div className="sidebar-title">
            <Menu size={22} />
            <h3>DANH MỤC SẢN PHẨM</h3>
          </div>

          <button
            className="sidebar-close"
            onClick={() => setShowSidebar(false)}
            aria-label="Đóng danh mục"
          >
            <X size={24} />
          </button>
        </div>

        {/* SIDEBAR CONTENT */}
        <div className="sidebar-content">

          {/* TẤT CẢ SẢN PHẨM */}
          <button
            className={`sidebar-item ${activeCategory === "Tất cả" ? "selected" : ""
              }`}
            onClick={() => selectCategory("Tất cả")}
          >
            <Grid3X3 size={21} />

            <span className="sidebar-item-name">
              Tất cả sản phẩm
            </span>

            <span className="sidebar-count">
              {products.length}
            </span>

            <ChevronRight size={16} />
          </button>

          {/* DANH MỤC SẢN PHẨM */}
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className={`sidebar-item ${activeCategory === category.name
                  ? "selected"
                  : ""
                  }`}
                onClick={() => selectCategory(category.name)}
              >
                <Icon size={21} />

                <div className="sidebar-item-info">
                  <span className="sidebar-item-name">
                    {category.name}
                  </span>

                  <small>{category.count}</small>
                </div>

                <span className="sidebar-count">
                  {getCategoryCount(category.name)}
                </span>

                <ChevronRight size={16} />
              </button>
            );
          })}
        </div>
      </aside>
      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <a href="/" className="footer-brand">VLXD <span>STORE</span></a>
            <p>
              Nhà cung cấp vật liệu xây dựng chất lượng,
              đồng hành cùng sự phát triển của mọi công trình.
            </p>
          </div>

          <div>
            <h3>Thông tin liên hệ</h3>
            <p>123 Nguyễn Văn Linh, TP. Hồ Chí Minh</p>
            <p>Hotline: 1900 6868</p>
            <p>Email: support@vlxdstore.vn</p>
          </div>

          <div>
            <h3>Hỗ trợ khách hàng</h3>
            <p>Hướng dẫn mua hàng</p>
            <p>Chính sách giao hàng</p>
            <p>Chính sách đổi trả</p>
          </div>

          <div>
            <h3>Danh mục</h3>
            <p>Xi măng và sắt thép</p>
            <p>Gạch xây dựng</p>
            <p>Sơn và điện nước</p>
          </div>
        </div>

        <div className="copyright">
          © 2026 VLXD STORE. All rights reserved.
        </div>
      </footer>
      {/* CART DRAWER */}
      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-title">
              <h2>Giỏ hàng ({cartCount})</h2>
              <button onClick={() => setShowCart(false)}><X /></button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingCart size={50} />
                <p>Giỏ hàng của bạn đang trống</p>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <div className="cart-row" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div className="cart-row-info">
                        <strong>{item.name}</strong>
                        <b>{money(item.price)}</b>
                        <div className="quantity">
                          <button onClick={() => changeQuantity(item.id, -1)}>
                            <Minus size={14} />
                          </button>
                          <span>{item.quantity}</span>
                          <button onClick={() => changeQuantity(item.id, 1)}>
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-total">
                  <span>Tổng tiền</span>
                  <strong>{money(cartTotal)}</strong>
                </div>
                <button className="checkout-button">
                  TIẾP TỤC MUA HÀNG
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
