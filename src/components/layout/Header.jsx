import { User, Heart, ShoppingCart, Menu, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    // Sửa class từ "sticky top-0" thành "relative w-full" để Header đứng yên tại đầu trang
    <header className="relative z-50 w-full bg-[#111] text-white shadow-lg">

      {/* THANH CHÍNH (LOGO, SEARCH, ACTIONS) */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5">
        
        {/* LOGO */}
    <Link href="/" className="flex items-center hover:opacity-90">
  <Image
    src="/img/logoVT.png"
    alt="VORTEX"
    width={100}
    height={100}
    className="w-[180px] h-[110px] object-contain"
  />
</Link>

        {/* THANH TÌM KIẾM */}
        <div className="flex flex-1 items-center overflow-hidden rounded-sm bg-white text-zinc-500 max-w-xl">
          <input
            type="text"
            placeholder="Tìm PC, máy chơi game, game, phụ kiện..."
            className="min-w-0 flex-1 px-3 py-2 text-xs text-zinc-900 outline-none"
          />
          <button
            type="button"
            className="bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 flex items-center gap-1"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tìm kiếm</span>
          </button>
        </div>

        {/* HÀNH ĐỘNG KHÁCH HÀNG */}
        <div className="flex items-center gap-4 sm:gap-6">
          <a href="/login" className="text-center group cursor-pointer">
            <User className="w-5 h-5 mx-auto text-zinc-300 group-hover:text-red-500 transition-colors" />
            <p className="mt-1 text-[11px] text-zinc-400 group-hover:text-white">Tài khoản</p>
          </a>
          <a href="/wishlist" className="text-center group cursor-pointer">
            <Heart className="w-5 h-5 mx-auto text-zinc-300 group-hover:text-red-500 transition-colors" />
            <p className="mt-1 text-[11px] text-zinc-400 group-hover:text-white">Yêu thích</p>
          </a>
          <a href="/cart" className="text-center group cursor-pointer">
            <ShoppingCart className="w-5 h-5 mx-auto text-zinc-300 group-hover:text-red-500 transition-colors" />
            <p className="mt-1 text-[11px] text-zinc-400 group-hover:text-white">Giỏ hàng</p>
          </a>
        </div>
      </div>

      {/* THANH MENU ĐIỀU HƯỚNG */}
      <nav className="border-t border-zinc-800 bg-[#171717] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-x-6 gap-y-3 px-5 py-3 text-[15px] font-semibold sm:px-8">
          <Link href="/products" className="flex items-center gap-1.5 hover:text-red-500 transition-colors">
            <Menu className="w-4 h-4" /> TẤT CẢ DANH MỤC
          </Link>
          <a href="/pc-gaming" className="hover:text-red-500 transition-colors">PC Gaming</a>
          <a href="/playstation" className="hover:text-red-500 transition-colors">PlayStation</a>
          <a href="/nintendo-switch" className="hover:text-red-500 transition-colors">Nintendo Switch</a>
          <a href="/game" className="hover:text-red-500 transition-colors">Game</a>
          <a href="/phu-kien" className="hover:text-red-500 transition-colors">Phụ kiện</a>
          <a href="/promotions" className="text-red-500 hover:text-red-600 transition-colors">Khuyến mãi</a>
        </div>
      </nav>
    </header>
  );
}


