
import { Search, Bell, Sun } from "lucide-react";

export default function Header({ title }) {
  return (
    <header className="header">
      <div>
        <h1>{title}</h1>
        <p>Chào mừng bạn quay trở lại hệ thống quản trị!</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Tìm kiếm..." />
        </div>

        <button className="header-icon">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <button className="header-icon">
          <Sun size={20} />
        </button>
      </div>
    </header>
  );
}
