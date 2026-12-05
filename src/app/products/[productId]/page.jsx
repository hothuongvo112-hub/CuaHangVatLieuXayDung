"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";

function ProductDetailContent() {
  const params = useParams();
  const productId = params?.productId;
  const router = useRouter();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("mota");
  const [activeImgIndex, setActiveImgIndex] = useState(0);

  // Các State quản lý biến thể
  const [selectedRam, setSelectedRam] = useState("32GB");
  const [selectedSsd, setSelectedSsd] = useState("1TB");
  const [selectedColor, setSelectedColor] = useState("Midnight Black");
  const [selectedVersion, setSelectedVersion] = useState("Standard");

  useEffect(() => {
    if (!productId) return;

    async function fetchProductData() {
      try {
        setLoading(true);
        let foundProduct = null;
        const endpoints = ["consoles", "bestSellers", "newGames"];

        for (const endpoint of endpoints) {
          const res = await fetch(`http://localhost:5000/${endpoint}/${productId}`);
          if (res.ok) {
            foundProduct = await res.json();
            break;
          }
        }

        if (foundProduct) {
          // Gán ảnh thực tế bổ sung cho trang chi tiết nếu ID trùng khớp dữ liệu mẫu
          if (foundProduct.id === 2 || foundProduct.id === "cs1") foundProduct.image = "https://haloshop.vn/wp-content/uploads/2025/02/Playstation-Portal-Midnight-Black-For-PS5.webp";
          if (foundProduct.id === 3 || foundProduct.id === "cs2") foundProduct.image = "https://haloshop.vn/wp-content/uploads/2025/02/Nintendo-Switch-OLED-model-with-White-Joy-Con-Anima-5-1.jpg";
          if (foundProduct.id === 4) foundProduct.image = "https://haloshop.vn/wp-content/uploads/2025/02/bose-noise-cancelling-headphones-700-black-700x700-1.jpg";
          setProduct(foundProduct);
        }
      } catch (error) {
        console.error("Lỗi khi tải chi tiết sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProductData();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f8f9fa]">
        <p className="text-zinc-500 font-medium">Đang tải thông tin chi tiết...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f9fa] gap-4">
        <p className="text-red-600 font-bold text-lg">Sản phẩm không tồn tại!</p>
        <Link href="/" className="rounded-sm bg-zinc-900 px-4 py-2 text-sm font-bold text-white hover:bg-zinc-800">
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const categoryStr = product.category?.toLowerCase() || "";
  const isPC = categoryStr.includes("pc");
  const isPlayStation = categoryStr.includes("playstation") || categoryStr.includes("ps");
  const isNintendo = categoryStr.includes("nintendo") || categoryStr.includes("switch");
  const isAccessory = categoryStr.includes("tai nghe") || categoryStr.includes("chuột") || categoryStr.includes("bàn phím") || categoryStr.includes("phụ kiện");

  // Tính toán giá tiền thực tế
  const getCalculatedPrice = () => {
    let rawPrice = product?.price;
    if (typeof rawPrice === "string") {
      rawPrice = rawPrice.replace(/\./g, "");
    }
    let price = parseInt(rawPrice, 10);
    if (isNaN(price)) price = 5990000; 

    if (isPC) {
      if (selectedRam === "64GB") price += 2500000;
      if (selectedSsd === "2TB") price += 2000000;
    }
    if (isNintendo && selectedVersion === "OLED") {
      price += 1500000;
    }
    return price;
  };

  const currentPrice = getCalculatedPrice();
  
  const getOldPrice = () => {
    let rawOldPrice = product?.oldPrice;
    if (typeof rawOldPrice === "string") {
      rawOldPrice = rawOldPrice.replace(/\./g, "");
    }
    let oldP = parseInt(rawOldPrice, 10);
    if (isNaN(oldP)) oldP = currentPrice + 1200000;
    return oldP;
  };

  const oldPrice = getOldPrice();

  // Logic xử lý giỏ hàng chi tiết (Nâng cấp & Mua ngay)
  const handleAddToCart = (redirect = false) => {
    const currentCart = JSON.parse(localStorage.getItem("vortex_cart") || "[]");
    const formattedCurrentPrice = currentPrice.toLocaleString("vi-VN") + "đ";
    
    // Thu thập chuỗi thông tin phân loại biến thể đã chọn
    let customSpecs = [];
    if (isPC) customSpecs.push(selectedRam, selectedSsd);
    if (isPlayStation) customSpecs.push(selectedColor);
    if (isNintendo) customSpecs.push(`${selectedVersion} Edition`);
    if (isAccessory) customSpecs.push(selectedColor);
    
    const customName = customSpecs.length > 0 
      ? `${product.name} (${customSpecs.join(" / ")})`
      : product.name;

    // Định danh mã ID độc nhất theo thuộc tính để tránh cộng dồn sai sản phẩm nâng cấp
    const cartItemId = `${product.id}-${customSpecs.join("-")}`;
    const existingItemIndex = currentCart.findIndex((item) => item.id === cartItemId);

    if (existingItemIndex > -1) {
      currentCart[existingItemIndex].quantity += quantity;
    } else {
      currentCart.push({
        id: cartItemId,
        name: customName,
        category: product.category || "Thiết bị",
        price: formattedCurrentPrice,
        image: product.image,
        quantity: quantity
      });
    }

    localStorage.setItem("vortex_cart", JSON.stringify(currentCart));

    if (redirect) {
      router.push("/cart");
    } else {
      alert(`Đã thêm thành công ${quantity} thiết bị vào giỏ hàng!`);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f9fa] text-zinc-900 py-6 font-sans">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="mb-4 text-xs text-zinc-500">
          <Link href="/" className="hover:text-red-600 transition">Trang chủ</Link>
          <span className="mx-2">/</span>
          <span className="hover:text-red-600 transition uppercase">{product.category || "Cửa hàng"}</span>
          <span className="mx-2">/</span>
          <span className="text-zinc-400 font-medium">{product.name}</span>
        </nav>

        {/* KHỐI TỔNG QUAN TẤT CẢ THÔNG TIN SẢN PHẨM */}
        <div className="grid grid-cols-1 gap-8 rounded-sm border border-zinc-200 bg-white p-4 md:grid-cols-12 lg:p-6 shadow-sm">
          
          {/* CỘT TRÁI: HỆ THỐNG HÌNH ẢNH */}
          <div className="flex gap-3 md:col-span-6">
            <div className="flex flex-col gap-2 w-16 shrink-0">
              {[product.image, product.image, product.image].map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImgIndex(index)}
                  className={`relative aspect-square w-16 overflow-hidden rounded-sm border p-1 bg-white transition ${
                    activeImgIndex === index ? "border-red-600" : "border-zinc-200 hover:border-zinc-400"
                  }`}
                >
                  <img src={img || "https://placehold.co"} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>

            <div className="relative aspect-square flex-1 overflow-hidden rounded-sm border border-zinc-100 bg-[#fbfbfb] p-4 flex items-center justify-center">
              <img src={product.image || "https://placehold.co"} alt={product.name} className="h-full max-h-[420px] w-auto object-contain" />
            </div>
          </div>

          {/* CỘT PHẢI: KHỐI CHỌN BIẾN THỂ VÀ ĐẶT HÀNG */}
          <div className="flex flex-col md:col-span-6">
            <span className="text-xs font-bold text-zinc-400 uppercase">✨ Phân Phối Chính Hãng Bán Chạy</span>
            <h1 className="mt-1 text-xl font-black text-zinc-900 sm:text-2xl lg:text-3xl tracking-tight">{product.name}</h1>

            {/* Khối hiển thị giá */}
            <div className="mt-4 bg-zinc-50/70 p-4 rounded-sm border border-zinc-100">
              <div className="flex items-baseline gap-3">
                <span className="text-2xl font-black text-red-600 sm:text-3xl">
                  {(currentPrice * quantity).toLocaleString("vi-VN")}đ
                </span>
                <span className="text-xs text-zinc-400 line-through">
                  {(oldPrice * quantity).toLocaleString("vi-VN")}đ
                </span>
              </div>
            </div>

            {/* Khối tùy chỉnh Rẽ nhánh UI Biến thể */}
            {isPC && (
              <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-bold text-zinc-700">Nâng cấp RAM:</p>
                  <div className="mt-2 flex gap-2">
                    {["32GB", "64GB"].map((ram) => (
                      <button key={ram} onClick={() => setSelectedRam(ram)} className={`rounded-sm border px-4 py-2 text-xs font-bold ${selectedRam === ram ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 bg-white"}`}>{ram}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-zinc-700">Dung lượng SSD:</p>
                  <div className="mt-2 flex gap-2">
                    {["1TB", "2TB"].map((ssd) => (
                      <button key={ssd} onClick={() => setSelectedSsd(ssd)} className={`rounded-sm border px-4 py-2 text-xs font-bold ${selectedSsd === ssd ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 bg-white"}`}>{ssd}</button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isPlayStation && (
              <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-bold text-zinc-700">Màu sắc thiết bị:</p>
                  <div className="mt-2 flex gap-2">
                    {["Standard White", "Midnight Black"].map((color) => (
                      <button 
                        key={color} 
                        onClick={() => setSelectedColor(color)} 
                        className={`rounded-sm border px-4 py-2 text-xs font-bold transition ${selectedColor === color ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 bg-white hover:border-zinc-400"}`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isNintendo && (
              <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-bold text-zinc-700">Phiên bản máy:</p>
                  <div className="mt-2 flex gap-2">
                    {["Standard", "OLED"].map((ver) => (
                      <button 
                        key={ver} 
                        onClick={() => setSelectedVersion(ver)} 
                        className={`rounded-sm border px-4 py-2 text-xs font-bold transition ${selectedVersion === ver ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 bg-white hover:border-zinc-400"}`}
                      >
                        {ver} Phiên bản
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {isAccessory && (
              <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4">
                <div>
                  <p className="text-xs font-bold text-zinc-700">Màu sắc phụ kiện:</p>
                  <div className="mt-2 flex gap-2">
                    {["Chính hãng (Đen)", "Chính hãng (Trắng)"].map((color) => (
                      <button 
                        key={color} 
                        onClick={() => setSelectedColor(color)} 
                        className={`rounded-sm border px-4 py-2 text-xs font-bold transition ${selectedColor === color ? "border-red-600 bg-red-50 text-red-600" : "border-zinc-200 bg-white hover:border-zinc-400"}`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Khối quà tặng ưu đãi độc quyền */}
            <div className="mt-5 rounded-sm border border-red-200 bg-red-50/40 p-4 text-xs">
              <h3 className="font-extrabold text-red-600 uppercase tracking-wide">🎁 ƯU ĐÃI ĐI KÈM CHÍNH HÃNG:</h3>
              <ul className="mt-2 space-y-1 list-inside list-disc pl-1 text-zinc-700 font-medium">
                {isPC && <li>Tặng Windows 11 Home & Bộ phím chuột cơ Gaming cao cấp.</li>}
                {(isPlayStation || isNintendo) && <li>Tặng dán kính cường lực & Giảm 10% khi mua thêm tay cầm / Đĩa game.</li>}
                {isAccessory && <li>Tặng túi đựng bảo vệ cao cấp & Giao hàng siêu tốc tận nơi.</li>}
              </ul>
            </div>

            {/* Khu vực chọn số lượng và nút Đặt hàng tương tác giỏ hàng */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center border border-zinc-200 rounded-sm bg-white shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))} 
                  className="px-3 py-2 text-zinc-500 font-bold hover:bg-zinc-50 transition"
                >
                  -
                </button>
                <span className="w-12 text-center text-sm font-bold border-x border-zinc-200 py-2 select-none">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(quantity + 1)} 
                  className="px-3 py-2 text-zinc-500 font-bold hover:bg-zinc-50 transition"
                >
                  +
                </button>
              </div>
              
              <button 
                onClick={() => handleAddToCart(false)}
                className="rounded-sm border border-red-600 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 uppercase tracking-wide transition whitespace-nowrap"
              >
                Thêm vào giỏ
              </button>

              <button 
                onClick={() => handleAddToCart(true)}
                className="flex-1 rounded-sm bg-red-600 py-3 text-sm font-black text-white hover:bg-red-700 uppercase tracking-wide transition shadow-sm"
              >
                Mua ngay toàn quốc
              </button>
            </div>

          </div>
        </div>

        {/* KHỐI TABS THÔNG TIN CHI TIẾT SẢN PHẨM PHÍA DƯỚI */}
        <div className="mt-8 rounded-sm border border-zinc-200 bg-white shadow-sm">
          <div className="flex border-b border-zinc-200 bg-zinc-50/50">
            <button 
              onClick={() => setActiveTab("mota")} 
              className={`px-6 py-3.5 text-sm font-bold border-b-2 transition ${activeTab === "mota" ? "border-red-600 text-red-600 bg-white" : "text-zinc-500 border-transparent hover:text-zinc-800"}`}
            >
              Mô tả sản phẩm
            </button>
            <button 
              onClick={() => setActiveTab("thongso")} 
              className={`px-6 py-3.5 text-sm font-bold border-b-2 transition ${activeTab === "thongso" ? "border-red-600 text-red-600 bg-white" : "text-zinc-500 border-transparent hover:text-zinc-800"}`}
            >
              Thông số kỹ thuật
            </button>
          </div>

          <div className="p-6 text-sm text-zinc-700 leading-relaxed">
            {activeTab === "mota" ? (
              <p>{product.description || `Sản phẩm ${product.name} phân phối chính hãng hoàn toàn nguyên seal bốc máy, đi kèm đầy đủ phụ kiện tiêu chuẩn từ nhà sản xuất.`}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-zinc-200 text-left">
                  <tbody className="divide-y divide-zinc-100">
                    <tr>
                      <td className="py-2.5 font-bold text-zinc-500 w-40">Danh mục</td>
                      <td className="py-2.5 text-zinc-900 uppercase font-semibold">{product.category || "Chưa phân loại"}</td>
                    </tr>
                    {isPC && (
                      <>
                        <tr>
                          <td className="py-2.5 font-bold text-zinc-500">Cấu hình RAM</td>
                          <td className="py-2.5 text-zinc-900">{selectedRam} DDR5 High-Speed Dual Channel</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-bold text-zinc-500">Lưu trữ</td>
                          <td className="py-2.5 text-zinc-900">{selectedSsd} NVMe PCIe Gen4 SSD</td>
                        </tr>
                      </>
                    )}
                    {(isPlayStation || isNintendo) && (
                      <>
                        <tr>
                          <td className="py-2.5 font-bold text-zinc-500">Phiên bản lựa chọn</td>
                          <td className="py-2.5 text-zinc-900">{isPlayStation ? selectedColor : `${selectedVersion} Edition`}</td>
                        </tr>
                        <tr>
                          <td className="py-2.5 font-bold text-zinc-500">Kiểu thiết bị</td>
                          <td className="py-2.5 text-zinc-900">Console / Handheld Gaming Machine</td>
                        </tr>
                      </>
                    )}
                    {isAccessory && (
                      <tr>
                        <td className="py-2.5 font-bold text-zinc-500">Màu sắc phối</td>
                        <td className="py-2.5 text-zinc-900">{selectedColor}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-[#f8f9fa]"><p className="text-zinc-500 font-medium">Đang tải cấu hình...</p></div>}>
      <ProductDetailContent />
    </Suspense>
  );
}