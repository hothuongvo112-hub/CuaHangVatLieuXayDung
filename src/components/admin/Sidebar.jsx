
import {
  LayoutDashboard,
  Package,
  Layers,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Store,
  LogOut,
} from "lucide-react";

const menus = [
  { name: "Tổng quan", icon: LayoutDashboard, id: "dashboard" },
  { name: "Sản phẩm", icon: Package, id: "products" },
  { name: "Danh mục", icon: Layers, id: "categories" },
  { name: "Đơn hàng", icon: ShoppingCart, id: "orders" },
  { name: "Khách hàng", icon: Users, id: "customers" },
  { name: "Thống kê", icon: BarChart3, id: "statistics" },
  { name: "Cài đặt", icon: Settings, id: "settings" },
];

export default function Sidebar({ active, setActive }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Store size={25} />
        </div>
        <div>
          <h2>VLXD-STORE</h2>
          <span>ADMIN PANEL</span>
        </div>
      </div>

      <div className="sidebar-label">MENU CHÍNH</div>

      <nav className="sidebar-menu">
        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`menu-item ${
                active === item.id ? "active" : ""
              }`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="admin-profile">
          <div className="avatar">AD</div>
          <div>
            <strong>Administrator</strong>
            <span>Quản trị viên</span>
          </div>
        </div>

        <button className="logout-button">
          <LogOut size={18} />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
