
import Link from "next/link";
import Image from "next/image";

export default function AuthLayout({
  title,
  subtitle,
  children,
  image,
  promoTitle,
  promoDescription,
}) {
  return (
    <main className="min-h-screen bg-[#f3f3f3] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto grid min-h-[650px] max-w-[1400px] overflow-hidden bg-white shadow-xl lg:min-h-[780px] lg:grid-cols-[0.85fr_1.15fr]">
        {/* Hình gaming bên trái */}
        <section className="relative hidden min-h-full overflow-hidden bg-[#151515] text-white lg:block">

          <Image
            src={image}
            alt="Không gian gaming Vortex"
            fill
            priority
            sizes="(min-width: 1024px) 43vw, 0px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/60 to-[#111]/95" />

          <div className="relative z-10 flex h-full min-h-[780px] flex-col p-10 xl:p-12">
            <Link href="/" className="flex items-center gap-2 text-lg font-bold">
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-red-600 text-xl">
                V
              </span>
              <span>
                VORTEX <span className="text-red-500">GAMING</span>
              </span>
            </Link>

            <div className="my-auto max-w-md">
              <h2 className="text-3xl font-extrabold leading-tight xl:text-4xl">
                {promoTitle}
              </h2>

              <p className="mt-4 text-sm leading-7 text-zinc-300">
                {promoDescription}
              </p>

              <ul className="mt-6 space-y-4 text-sm text-zinc-200">
                <li className="flex items-center gap-3">
                  <span className="text-red-500">⊙</span>
                  Tích điểm cho mọi đơn hàng
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-500">⊙</span>
                  Ưu đãi thành viên độc quyền
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-red-500">⊙</span>
                  Hỗ trợ kỹ thuật ưu tiên
                </li>
              </ul>
            </div>

            <p className="text-[10px] tracking-wide text-zinc-400">
              VORTEX GAMING • PLAY WITHOUT LIMITS
            </p>
          </div>
        </section>

        {/* Form bên phải */}
        <section className="flex items-center justify-center px-5 py-8 sm:px-10 lg:px-12 xl:px-16">
          <div className="w-full max-w-[560px]">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-bold lg:hidden"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded bg-red-600 text-white">
                V
              </span>
              VORTEX <span className="text-red-600">GAMING</span>
            </Link>

            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
              {title}
            </h1>

            <p className="mt-2 text-sm text-zinc-500">{subtitle}</p>

            <div className="mt-8">{children}</div>

            <div className="mt-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-zinc-200" />
              <span className="text-xs text-zinc-400">hoặc tiếp tục với</span>
              <div className="h-px flex-1 bg-zinc-200" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-md border border-zinc-200 px-3 py-3 text-sm font-medium transition hover:bg-zinc-50"
              >
                <span className="font-bold">◎</span> Google
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-md border border-zinc-200 px-3 py-3 text-sm font-medium transition hover:bg-zinc-50"
              >
                <span className="font-bold">f</span> Facebook
              </button>
            </div>

            <div className="mt-6 rounded-md bg-zinc-100 px-4 py-3 text-xs leading-5 text-zinc-500">
              ⓘ Bạn gặp khó khăn? Liên hệ 1900 6868 hoặc support@vortex.vn để được hỗ trợ.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}