
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const chartData = [
  { month: "T1", revenue: 120 },
  { month: "T2", revenue: 180 },
  { month: "T3", revenue: 150 },
  { month: "T4", revenue: 250 },
  { month: "T5", revenue: 210 },
  { month: "T6", revenue: 320 },
  { month: "T7", revenue: 280 },
  { month: "T8", revenue: 390 },
  { month: "T9", revenue: 350 },
  { month: "T10", revenue: 450 },
  { month: "T11", revenue: 400 },
  { month: "T12", revenue: 520 },
];

const stats = [
  {
    title: "Tổng doanh thu",
    value: "125.500.000đ",
    change: "+12.5%",
    icon: DollarSign,
  },
  {
    title: "Đơn hàng",
    value: "356",
    change: "+8.2%",
    icon: ShoppingCart,
  },
  {
    title: "Sản phẩm",
    value: "1.250",
    change: "+5.4%",
    icon: Package,
  },
  {
    title: "Khách hàng",
    value: "845",
    change: "+10.8%",
    icon: Users,
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="stats-grid">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={index}>
              <div className="stat-top">
                <div className="stat-icon">
                  <Icon size={22} />
                </div>
                <span className="stat-change">
                  <TrendingUp size={14} />
                  {item.change}
                </span>
              </div>

              <p>{item.title}</p>
              <h2>{item.value}</h2>
            </div>
          );
        })}
      </div>

      <div className="dashboard-grid">
        <div className="panel revenue-panel">
          <div className="panel-heading">
            <div>
              <h3>Thống kê doanh thu</h3>
              <p>Doanh thu theo từng tháng</p>
            </div>

            <select defaultValue="2026">
              <option value="2026">Năm 2026</option>
              <option value="2025">Năm 2025</option>
            </select>
          </div>

          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="revenueColor"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#263244" strokeDasharray="3 3" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    background: "#172033",
                    border: "1px solid #334155",
                    borderRadius: "10px",
                    color: "#fff",
                  }}
                />

                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#10b981"
                  strokeWidth={3}
                  fill="url(#revenueColor)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div>
              <h3>Đơn hàng gần đây</h3>
              <p>Danh sách đơn hàng mới nhất</p>
            </div>
          </div>

          <div className="recent-order">
            <div>
              <strong>#DH001</strong>
              <span>Nguyễn Văn An</span>
            </div>
            <span className="status success">Hoàn thành</span>
          </div>

          <div className="recent-order">
            <div>
              <strong>#DH002</strong>
              <span>Trần Văn Bình</span>
            </div>
            <span className="status pending">Chờ xử lý</span>
          </div>

          <div className="recent-order">
            <div>
              <strong>#DH003</strong>
              <span>Lê Thị Hoa</span>
            </div>
            <span className="status shipping">Đang giao</span>
          </div>

          <div className="recent-order">
            <div>
              <strong>#DH004</strong>
              <span>Phạm Văn Nam</span>
            </div>
            <span className="status success">Hoàn thành</span>
          </div>
        </div>
      </div>
    </div>
  );
}
