
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "PC Vortex Nova R7 RTX 4070 SUPER",
    category: "PC Gaming",
    price: 39990000,
    oldPrice: 43990000,
    badge: "-9%",
    image: "/images/pc-1.jpg",
  },
  {
    id: 2,
    name: "PC Vortex Apex i7 RTX 4080 SUPER",
    category: "PC Gaming",
    price: 62990000,
    oldPrice: 68990000,
    badge: "Cao cấp",
    image: "/images/pc-2.jpg",
  },
  {
    id: 3,
    name: "PC Vortex Core i5 RTX 4060",
    category: "PC Gaming",
    price: 24490000,
    oldPrice: 26990000,
    badge: "-9%",
    image: "/images/pc-3.jpg",
  },
  {
    id: 4,
    name: "PC Vortex Pulse R5 RX 7700 XT",
    category: "PC Gaming",
    price: 28990000,
    oldPrice: 31990000,
    badge: "Bán chạy",
    image: "/images/pc-4.jpg",
  },
  {
    id: 5,
    name: "PC Vortex Mini i5 RTX 4060 Ti",
    category: "PC Gaming",
    price: 31490000,
    oldPrice: 34990000,
    badge: "Mini ITX",
    image: "/images/pc-5.jpg",
  },
  {
    id: 6,
    name: "PC Vortex Creator i9 RTX 4090",
    category: "PC Creator",
    price: 99990000,
    oldPrice: 109990000,
    badge: "Flagship",
    image: "/images/pc-6.jpg",
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("vi-VN").format(price) + "đ";

function FilterGroup({ title, children }) {
  return (
    <section className="border-b border-zinc-200 py-4">
      <h3 className="mb-3 text-sm font-bold">{title}</h3>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function FilterOption({ label, checked, onChange, type = "checkbox" }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-zinc-600 hover:text-red-600">
      <input
        type={type}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 accent-red-600"
      />
      <span>{label}</span>
    </label>
  );
}

function ProductCard({ product, favorite, onFavorite }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-sm border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-[#171717]">
        <Image
          src={product.image}
          alt={product.name}
          loading="lazy"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />

        <span className="absolute left-2 top-2 rounded-sm bg-red-600 px-2 py-1 text-[10px] font-bold text-white sm:text-xs">
          {product.badge}
        </span>

        <button
          type="button"
          onClick={() => onFavorite(product.id)}
          aria-label="Thêm vào yêu thích"
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded bg-white text-xl shadow hover:text-red-600"
        >
          {favorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="p-3 sm:p-4">
        <p className="text-xs font-medium text-red-600">{product.category}</p>
        <h2 className="mt-2 min-h-10 text-sm font-bold leading-5 sm:text-base">

          {product.name}
  <a
    href={`/products/${product.id}`}
    className="transition hover:text-red-600"
  >
    {product.name}
  </a>
</h2>
        <div className="mt-2 text-xs">
          <span className="text-amber-500">★★★★★</span>
          <span className="ml-1 text-zinc-400">4,9 (128)</span>
        </div>

        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-base font-extrabold text-red-600 sm:text-lg">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-zinc-400 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        </div>

        <button
          type="button"
          className="mt-3 w-full rounded-sm bg-red-600 px-2 py-3 text-sm font-bold text-white transition hover:bg-red-700"
        >
          🛒 Thêm vào giỏ
        </button>
      </div>
    </article>
  );
}

export default function ProductsPage() {
  const [minPrice, setMinPrice] = useState(0);
  const [gpu, setGpu] = useState(["NVIDIA RTX 40"]);
  const [cpu, setCpu] = useState(["Intel Core i7"]);
  const [usage, setUsage] = useState(["Chơi game 1080p"]);
  const [sort, setSort] = useState("default");
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const priceMatch =
        minPrice === 0 ||
        (minPrice === 25000000 && product.price < 25000000) ||
        (minPrice === 35000000 && product.price >= 25000000 && product.price < 35000000) ||
        (minPrice === 50000000 && product.price >= 35000000);

      const gpuMatch = gpu.length === 0 || gpu.includes(product.gpu);
      const cpuMatch = cpu.length === 0 || cpu.includes(product.cpu);
      const usageMatch = usage.length === 0 || usage.includes(product.usage);

      return priceMatch && gpuMatch && cpuMatch && usageMatch;
    });

    if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") result.sort((a, b) => b.price - a.price);

    return result;
  }, [minPrice, gpu, cpu, usage, sort]);

  function toggleFilter(value, current, setter) {
    setter(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
    setPage(1);
  }

  function clearFilters() {
    setMinPrice(0);
    setGpu([]);
    setCpu([]);
    setUsage([]);
    setSort("default");
    setPage(1);
  }

  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <main className="min-h-screen bg-[#f4f4f4]">
      <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
        {/* Bộ lọc nhanh */}
        <div className="mb-5 flex flex-wrap items-center gap-3 border border-zinc-200 bg-white p-3">
          {["RTX 40 Series", "Dưới 25 triệu", "Chơi game 2K", "Máy trắng", "Có sẵn"].map(
            (item, index) => (
              <button
                key={item}
                type="button"
                className={`rounded-sm border px-4 py-2 text-xs font-semibold ${
                  index === 0
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white hover:border-red-500 hover:text-red-600"
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Sidebar lọc */}
          <aside className="bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <h1 className="text-lg font-extrabold">Bộ lọc</h1>
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-red-600 hover:underline"
              >
                Xóa tất cả
              </button>
            </div>

            <FilterGroup title="Khoảng giá">
              <FilterOption
                type="radio"
                label="Tất cả mức giá"
                checked={minPrice === 0}
                onChange={() => setMinPrice(0)}
              />
              <FilterOption
                type="radio"
                label="Dưới 25 triệu"
                checked={minPrice === 25000000}
                onChange={() => setMinPrice(25000000)}
              />
              <FilterOption
                type="radio"
                label="25–35 triệu"
                checked={minPrice === 35000000}
                onChange={() => setMinPrice(35000000)}
              />
              <FilterOption
                type="radio"
                label="Trên 35 triệu"
                checked={minPrice === 50000000}
                onChange={() => setMinPrice(50000000)}
              />
            </FilterGroup>

            <FilterGroup title="Card đồ họa">
              {["NVIDIA RTX 40", "NVIDIA RTX 30", "AMD Radeon RX"].map(
                (value) => (
                  <FilterOption
                    key={value}
                    label={value}
                    checked={gpu.includes(value)}
                    onChange={() => toggleFilter(value, gpu, setGpu)}
                  />
                )
              )}
            </FilterGroup>

            <FilterGroup title="Bộ vi xử lý">
              {["Intel Core i7", "Intel Core i5", "Intel Core i9", "AMD Ryzen 5", "AMD Ryzen 7"].map(
                (value) => (
                  <FilterOption
                    key={value}
                    label={value}
                    checked={cpu.includes(value)}
                    onChange={() => toggleFilter(value, cpu, setCpu)}
                  />
                )
              )}
            </FilterGroup>

            <FilterGroup title="Nhu cầu">
              {["Chơi game 1080p", "Chơi game 2K", "Chơi game 4K", "Streaming & sáng tạo"].map(
                (value) => (
                  <FilterOption
                    key={value}
                    label={value}
                    checked={usage.includes(value)}
                    onChange={() => toggleFilter(value, usage, setUsage)}
                  />
                )
              )}
            </FilterGroup>
          </aside>

          {/* Danh sách sản phẩm */}
          <section className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  PC Gaming
                </h2>
                <p className="mt-1 text-sm text-zinc-500">
                  Hiển thị {visibleProducts.length} trong tổng số{" "}
                  {filteredProducts.length} sản phẩm
                </p>
              </div>

              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="rounded-sm border border-zinc-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-red-500"
              >
                <option value="default">Sắp xếp mặc định</option>
                <option value="price-asc">Giá tăng dần</option>
                <option value="price-desc">Giá giảm dần</option>
              </select>
            </div>

            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    favorite={favorites.includes(product.id)}
                    onFavorite={(id) =>
                      setFavorites((current) =>
                        current.includes(id)
                          ? current.filter((item) => item !== id)
                          : [...current, id]
                      )
                    }
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white p-10 text-center">
                <p className="text-lg font-bold">Không tìm thấy sản phẩm</p>
                <p className="mt-2 text-sm text-zinc-500">
                  Hãy thay đổi bộ lọc hoặc xóa bộ lọc để xem thêm sản phẩm.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 rounded bg-red-600 px-5 py-3 text-sm font-bold text-white"
                >
                  Xóa bộ lọc
                </button>
              </div>
            )}

            {/* Phân trang */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="h-10 rounded border border-zinc-200 bg-white px-4 text-sm disabled:opacity-40"
              >
                ←
              </button>

              {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                (pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`h-10 min-w-10 rounded border px-3 text-sm font-semibold ${
                      currentPage === pageNumber
                        ? "border-red-600 bg-red-600 text-white"
                        : "border-zinc-200 bg-white hover:border-red-500"
                    }`}
                  >
                    {pageNumber}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={currentPage === pageCount}
                onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                className="h-10 rounded border border-zinc-200 bg-white px-4 text-sm disabled:opacity-40"
              >
                →
              </button>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}