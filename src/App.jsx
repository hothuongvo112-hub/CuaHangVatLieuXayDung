
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

const pageTitles = {
  dashboard: "Tổng quan",
  products: "Quản lý sản phẩm",
  categories: "Quản lý danh mục",
  orders: "Quản lý đơn hàng",
  customers: "Quản lý khách hàng",
  statistics: "Thống kê",
  settings: "Cài đặt hệ thống",
};

export default function App() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="admin-layout">
      <Sidebar active={active} setActive={setActive} />

      <main className="main-content">
        <Header title={pageTitles[active]} />

        {active === "dashboard" ? (
          <Dashboard />
        ) : (
          <div className="panel coming-soon">
            <h2>{pageTitles[active]}</h2>
            <p>Trang này sẽ được xây dựng ở bước tiếp theo.</p>
          </div>
        )}
      </main>
    </div>
  );
}
