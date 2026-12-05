
import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h2>VLXD <span>STORE</span></h2>
          <p>
            Nhà cung cấp vật liệu xây dựng uy tín,
            chất lượng và giá cả cạnh tranh.
          </p>
        </div>

        <div>
          <h3>Thông tin cửa hàng</h3>
          <p><MapPin size={16} /> 123 Nguyễn Văn Linh, TP.HCM</p>
          <p><Phone size={16} /> 1900 6868</p>
          <p><Mail size={16} /> support@vlxdstore.vn</p>
        </div>

        <div>
          <h3>Hỗ trợ khách hàng</h3>
          <p>Hướng dẫn mua hàng</p>
          <p>Chính sách giao hàng</p>
          <p>Chính sách đổi trả</p>
          <p>Liên hệ với chúng tôi</p>
        </div>

        <div>
          <h3>Giờ làm việc</h3>
          <p>Thứ 2 - Thứ 7: 7:00 - 18:00</p>
          <p>Chủ nhật: 7:00 - 12:00</p>
        </div>
      </div>

      <div className="copyright">
        © 2026 VLXD STORE. All rights reserved.
      </div>
    </footer>
  );
}
