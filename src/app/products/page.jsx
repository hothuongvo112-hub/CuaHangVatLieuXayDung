
"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useMemo, useState } from "react";

const products = [
  {
    id: 1,
    name: "Gạch men lát nền 60x60 cao cấp",
    category: "Gạch men",
    price: 185000,
    oldPrice: 220000,
    unit: "m²",
    image: "https://down-id.img.susercontent.com/file/id-11134207-7ra0i-mdvbhg3ka6ws3a",
    tag: "BÁN CHẠY",
    size: "60x60 cm",
    material: "Gạch men",
    surface: "Bóng kính",
    color: "Trắng vân đá",
    origin: "Việt Nam",
    description: "Gạch men lát nền với họa tiết vân đá sang trọng, phù hợp với nhiều không gian sử dụng.",
  },
  {
    id: 2,
    name: "Gạch đá bóng kính 80x80",
    category: "Gạch bóng kính",
    price: 265000,
    oldPrice: 300000,
    unit: "m²",
    image: "https://mobileimages.lowes.com/productimages/d73443a5-1875-45f0-a07f-cc6eea3acd0d/67710445.jpeg",
    tag: "CAO CẤP",
    size: "80x80 cm",
    material: "Porcelain",
    surface: "Bóng kính",
    color: "Trắng vân xám",
    origin: "Việt Nam",
    description: "Gạch bóng kính khổ lớn, bề mặt sáng bóng, họa tiết vân đá tự nhiên.",
  },
  {
    id: 3,
    name: "Gạch ốp tường 30x60",
    category: "Gạch men",
    price: 155000,
    oldPrice: 180000,
    unit: "m²",
    image: "https://www.nationaltiles.com.au/media/catalog/product/n/t/nt25-7084fl_ecomm.jpg",
    tag: "PHỔ BIẾN",
    size: "30x60 cm",
    material: "Ceramic",
    surface: "Bóng",
    color: "Trắng",
    origin: "Việt Nam",
    description: "Gạch ốp tường thiết kế hiện đại, dễ phối hợp với nhiều phong cách nội thất.",
  },
  {
    id: 4,
    name: "Gạch lát nền vân đá 1m x 1m",
    category: "Gạch khổ lớn",
    price: 390000,
    oldPrice: 450000,
    unit: "m²",
    image: "https://image.made-in-china.com/155f0j00eCtkLDwswJbB/White-Ceramicas-Piso-Porcelanato-60X60-60X120-Porcelain-Ceramic-Tiles.webp",
    tag: "NỔI BẬT",
    size: "100x100 cm",
    material: "Porcelain",
    surface: "Bóng kính",
    color: "Trắng vân marble",
    origin: "Nhập khẩu",
    description: "Gạch khổ lớn với đường vân đá tinh tế, tạo cảm giác sang trọng.",
  },
  {
    id: 5,
    name: "Gạch ốp lát vân marble 40x80",
    category: "Gạch men",
    price: 225000,
    oldPrice: 260000,
    unit: "m²",
    image: "https://ceramicapromat.pl/7797-large_default/dune-megalos-agora-listellino-4x295.jpg",
    tag: "MỚI",
    size: "40x80 cm",
    material: "Porcelain",
    surface: "Bóng",
    color: "Vân marble",
    origin: "Việt Nam",
    description: "Gạch vân marble phù hợp cho nhu cầu ốp tường và lát nền.",
  },
  {
    id: 6,
    name: "Bồn cầu vệ sinh cao cấp",
    category: "Thiết bị vệ sinh",
    price: 2850000,
    oldPrice: 3200000,
    unit: "Bộ",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700",
    tag: "ƯU ĐÃI",
    size: "Theo mẫu",
    material: "Sứ vệ sinh",
    surface: "Men bóng",
    color: "Trắng",
    origin: "Việt Nam",
    description: "Bồn cầu sứ vệ sinh thiết kế hiện đại, dễ dàng vệ sinh và sử dụng.",
  },
  {
    id: 7,
    name: "Bộ vòi sen tắm nóng lạnh",
    category: "Sen vòi",
    price: 1250000,
    oldPrice: 1500000,
    unit: "Bộ",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700&sat=-30",
    tag: "BÁN CHẠY",
    size: "Theo mẫu",
    material: "Inox",
    surface: "Mạ sáng",
    color: "Bạc",
    origin: "Việt Nam",
    description: "Bộ vòi sen nóng lạnh tiện dụng cho phòng tắm gia đình.",
  },
  {
    id: 8,
    name: "Chậu lavabo phòng tắm",
    category: "Thiết bị vệ sinh",
    price: 950000,
    oldPrice: 1150000,
    unit: "Chiếc",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=700&fit=crop",
    tag: "CAO CẤP",
    size: "Theo mẫu",
    material: "Sứ",
    surface: "Men bóng",
    color: "Trắng",
    origin: "Việt Nam",
    description: "Chậu lavabo sứ thiết kế thanh lịch, phù hợp với nhiều phòng tắm.",
  },
  {
    id: 9,
    name: "Bồn nước inox dung tích lớn",
    category: "Bồn nước",
    price: 3200000,
    oldPrice: 3500000,
    unit: "Bồn",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=700",
    tag: "GIÁ TỐT",
    size: "Theo mẫu",
    material: "Inox",
    surface: "Inox sáng",
    color: "Bạc",
    origin: "Việt Nam",
    description: "Bồn chứa nước phục vụ nhu cầu sinh hoạt gia đình.",
  },
  {
    id: 10,
    name: "Máy nước nóng năng lượng mặt trời",
    category: "Năng lượng mặt trời",
    price: 6500000,
    oldPrice: 7200000,
    unit: "Bộ",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=700",
    tag: "TIẾT KIỆM",
    size: "Theo mẫu",
    material: "Theo cấu hình",
    surface: "Kim loại",
    color: "Bạc",
    origin: "Việt Nam",
    description: "Thiết bị sử dụng năng lượng mặt trời để hỗ trợ làm nóng nước.",
  },
  {
    id: 11,
    name: "Gạch viền trang trí 7x60",
    category: "Gạch viền",
    price: 65000,
    oldPrice: 80000,
    unit: "Thanh",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=700",
    tag: "TRANG TRÍ",
    size: "7x60 cm",
    material: "Gạch men",
    surface: "Bóng",
    color: "Vân đá",
    origin: "Việt Nam",
    description: "Gạch viền trang trí tạo điểm nhấn cho các khu vực ốp lát.",
  },
  {
    id: 12,
    name: "Gạch lát nền 50x50 vân đá",
    category: "Gạch men",
    price: 145000,
    oldPrice: 170000,
    unit: "m²",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&fit=crop",
    tag: "GIÁ TỐT",
    size: "50x50 cm",
    material: "Gạch men",
    surface: "Bóng",
    color: "Vân đá",
    origin: "Việt Nam",
    description: "Gạch lát nền vân đá có thiết kế hiện đại, phù hợp nhiều công trình.",
  },
];

const formatPrice = (price) =>
  Number(price).toLocaleString("vi-VN") + "đ";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const product = useMemo(
    () => products.find((item) => item.id === Number(params.id)),
    [params.id]
  );

  const relatedProducts = products
    .filter(
      (item) =>
        item.category === product?.category &&
        item.id !== product?.id
    )
    .slice(0, 4);

  if (!product) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
        <h1 className="text-2xl font-bold text-gray-800">
          Không tìm thấy sản phẩm
        </h1>
        <Link
          href="/"
          className="mt-5 rounded-lg bg-orange-600 px-6 py-3 text-white"
        >
          Quay về trang chủ
        </Link>
      </main>
    );
  }

  const total = product.price * quantity;
  const discount = Math.round(
    ((product.oldPrice - product.price) / product.oldPrice) * 100
  );

  const addToCart = (goToCart = false) => {
    try {
      const cart = JSON.parse(
        localStorage.getItem("vlxd_cart") || "[]"
      );

      const existing = cart.find(
        (item) => Number(item.id) === product.id
      );

      if (existing) {
        existing.quantity =
          Number(existing.quantity || 0) + quantity;
      } else {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          unit: product.unit,
          quantity,
        });
      }

      localStorage.setItem("vlxd_cart", JSON.stringify(cart));

      if (goToCart) {
        router.push("/cart");
      } else {
        setAdded(true);
        setTimeout(() => setAdded(false), 2500);
      }
    } catch (error) {
      alert("Không thể thêm sản phẩm vào giỏ hàng.");
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">
          <Link href="/" className="hover:text-orange-600">
            Trang chủ
          </Link>
          <span>/</span>
          <span>{product.category}</span>
          <span>/</span>
          <span className="font-medium text-gray-800">
            {product.name}
          </span>
        </div>

        {/* Product detail */}
        <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-2 md:p-7">

          {/* Product image */}
          <div>
            <div className="relative flex h-[350px] items-center justify-center overflow-hidden rounded-xl bg-gray-50 sm:h-[480px]">
              <span className="absolute left-4 top-4 z-10 rounded-md bg-red-500 px-3 py-1 text-sm font-bold text-white">
                -{discount}%
              </span>

              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-contain p-5"
              />
            </div>

            <div className="mt-3 grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="flex h-20 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 p-2"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} ${item}`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product information */}
          <div className="flex flex-col">
            <div className="mb-3">
              <span className="rounded bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                {product.tag}
              </span>
            </div>

            <h1 className="text-2xl font-bold leading-relaxed text-gray-900 sm:text-3xl">
              {product.name}
            </h1>

            <div className="mt-3 flex flex-wrap gap-4 text-sm text-gray-500">
              <span>Mã sản phẩm: VLXD-{product.id}</span>
              <span>Danh mục: {product.category}</span>
            </div>

            {/* Price */}
            <div className="mt-6 rounded-xl bg-orange-50 p-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-3xl font-extrabold text-orange-600">
                  {formatPrice(product.price)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
                  Giảm {discount}%
                </span>
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Đơn giá tính theo {product.unit}
              </p>
            </div>

            {/* Specifications */}
            <div className="mt-7">
              <h2 className="mb-4 text-lg font-bold">
                Thông số sản phẩm
              </h2>

              <div className="divide-y divide-gray-100 rounded-xl border border-gray-100">
                {[
                  ["Kích thước", product.size],
                  ["Chất liệu", product.material],
                  ["Bề mặt", product.surface],
                  ["Màu sắc", product.color],
                  ["Xuất xứ", product.origin],
                  ["Đơn vị tính", product.unit],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-2 gap-3 px-4 py-3 text-sm"
                  >
                    <span className="text-gray-500">{label}</span>
                    <span className="font-semibold text-gray-800">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <label className="mb-3 block font-bold">
                Số lượng ({product.unit})
              </label>

              <div className="flex items-center gap-0">
                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  className="h-11 w-11 rounded-l-lg border border-gray-300 text-xl hover:bg-gray-100"
                >
                  −
                </button>

                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) =>
                    setQuantity(
                      Math.max(1, Number(e.target.value) || 1)
                    )
                  }
                  className="h-11 w-20 border-y border-gray-300 text-center font-semibold outline-none"
                />

                <button
                  onClick={() =>
                    setQuantity((prev) => prev + 1)
                  }
                  className="h-11 w-11 rounded-r-lg border border-gray-300 text-xl hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="mt-5 flex items-center justify-between rounded-lg bg-gray-50 p-4">
              <span className="font-medium text-gray-600">
                Tổng tiền tạm tính
              </span>
              <span className="text-2xl font-extrabold text-orange-600">
                {formatPrice(total)}
              </span>
            </div>

            {/* Buttons */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                onClick={() => addToCart(false)}
                className="rounded-xl border-2 border-orange-600 px-4 py-4 font-bold text-orange-600 transition hover:bg-orange-50"
              >
                🛒 Thêm vào giỏ hàng
              </button>

              <button
                onClick={() => addToCart(true)}
                className="rounded-xl bg-orange-600 px-4 py-4 font-bold text-white transition hover:bg-orange-700"
              >
                Mua ngay
              </button>
            </div>

            {added && (
              <div className="mt-4 rounded-lg bg-green-50 p-3 text-center text-sm font-semibold text-green-700">
                ✓ Đã thêm sản phẩm vào giỏ hàng!
              </div>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg border border-gray-100 p-3">
                🚚 <b>Giao hàng</b>
                <p className="mt-1 text-gray-500">
                  Hỗ trợ giao hàng tận nơi
                </p>
              </div>
              <div className="rounded-lg border border-gray-100 p-3">
                🛡️ <b>Chất lượng</b>
                <p className="mt-1 text-gray-500">
                  Kiểm tra hàng trước khi nhận
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <section className="mt-8 rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h2 className="border-b pb-4 text-xl font-bold">
            Mô tả sản phẩm
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            {product.description}
          </p>
          <p className="mt-3 leading-8 text-gray-600">
            Sản phẩm VLXD STORE cung cấp hướng đến chất lượng,
            tính thẩm mỹ và khả năng đáp ứng nhu cầu xây dựng,
            sửa chữa nhà ở và các công trình dân dụng.
          </p>
        </section>

        {/* Related products */}
        <section className="mt-8 pb-12">
          <h2 className="mb-5 text-xl font-bold">
            Sản phẩm liên quan
          </h2>

          {relatedProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  href={`/products/${item.id}`}
                  className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-44 items-center justify-center bg-gray-50 p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-2 min-h-12 text-sm font-semibold">
                      {item.name}
                    </h3>
                    <p className="mt-2 font-bold text-orange-600">
                      {formatPrice(item.price)}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      / {item.unit}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              Chưa có sản phẩm liên quan.
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
