import "./globals.css";

export const metadata = {
  title: "VLXD STORE - Vật liệu xây dựng",
  description: "Cửa hàng vật liệu xây dựng chất lượng và uy tín",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}