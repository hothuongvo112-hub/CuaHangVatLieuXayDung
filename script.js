<<<<<<< HEAD
function switchPage(pageId, element) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => sec.classList.remove('active'));

    const targetSection = document.getElementById(pageId);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    if (element) {
        const menuItems = document.querySelectorAll('.sidebar-menu li');
        menuItems.forEach(item => item.classList.remove('active'));
        element.classList.add('active');
    }

    const titleMap = {
        'dashboard': { title: 'Tổng quan', sub: 'Trang chủ / Dashboard' },
        'san-pham': { title: 'Quản lý sản phẩm', sub: 'Trang chủ / Sản phẩm' },
        'don-hang': { title: 'Quản lý đơn hàng', sub: 'Trang chủ / Đơn hàng' },
        'khach-hang': { title: 'Quản lý khách hàng', sub: 'Trang chủ / Khách hàng' },
        'danh-muc': { title: 'Quản lý danh mục', sub: 'Trang chủ / Danh mục' },
        'thong-ke': { title: 'Thống kê doanh thu', sub: 'Trang chủ / Thống kê' },
        'cai-dat': { title: 'Cài đặt hệ thống', sub: 'Trang chủ / Cài đặt' },
        'form-san-pham': { title: 'Chỉnh sửa sản phẩm', sub: 'Sản phẩm / Thêm & Sửa' },
        'form-don-hang': { title: 'Chi tiết đơn hàng', sub: 'Đơn hàng / Xử lý' },
        'form-khach-hang': { title: 'Chỉnh sửa khách hàng', sub: 'Khách hàng / Thêm & Sửa' },
        'form-danh-muc': { title: 'Chỉnh sửa danh mục', sub: 'Danh mục / Thêm & Sửa' }
    };

    if (titleMap[pageId]) {
        document.getElementById('page-heading').innerText = titleMap[pageId].title;
        document.getElementById('page-subheading').innerText = titleMap[pageId].sub;
    }
}

function openEditForm(type) {
    if (type === 'san-pham') switchPage('form-san-pham', null);
    else if (type === 'don-hang') switchPage('form-don-hang', null);
    else if (type === 'khach-hang') switchPage('form-khach-hang', null);
    else if (type === 'danh-muc') switchPage('form-danh-muc', null);
}

// Phân trang gọn gàng (6 dòng/trang)
function renderPaginationTable(dataArray, tbodyId, infoId, paginationId, rowTemplateFn) {
    const rowsPerPage = 6;
    let currentPage = 1;
    const totalPages = Math.ceil(dataArray.length / rowsPerPage);

    function displayPage(page) {
        currentPage = page;
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        const paginatedItems = dataArray.slice(start, end);

        let html = '';
        paginatedItems.forEach((item, index) => {
            html += rowTemplateFn(item, start + index + 1);
        });
        document.getElementById(tbodyId).innerHTML = html;

        document.getElementById(infoId).innerText = `Hiển thị ${start + 1}–${Math.min(end, dataArray.length)} trong ${dataArray.length} mục`;

        let btnHtml = '';
        for (let i = 1; i <= totalPages; i++) {
            btnHtml += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="window.changePage_${tbodyId}(${i})">${i}</button>`;
=======
// ==========================================
// VORTEX GAMING - ADMIN PANEL SCRIPT
// ==========================================

function switchPage(pageId, element) {
    document.querySelectorAll('.page-section').forEach(el => el.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if(element) {
        document.querySelectorAll('.sidebar-menu li').forEach(li => li.classList.remove('active'));
        element.classList.add('active');
    }
}

// Tự động chuyển đơn hàng sang "Đã duyệt" khi bấm xem chi tiết
function viewOrderDetail(orderId) {
    alert('Xem chi tiết đơn hàng ' + orderId + ': Đơn hàng đã tự động chuyển sang trạng thái [ĐÃ DUYỆT]!');
}

function openEditForm(type) {
    alert('Mở form thêm/sửa ' + type);
}

// --- KHỞI TẠO DỮ LIỆU & BIỂU ĐỒ ---

// 1. Dữ liệu 30 Biến thể sản phẩm
const products = Array.from({ length: 30 }, (_, i) => ({
    name: `PC/Laptop Gaming Vortex Mẫu ${i + 1} • RTX ${4050 + (i % 4) * 10}`,
    sku: `SKU-VRT-${1000 + i}`,
    category: i % 2 === 0 ? 'PC Gaming' : 'Laptop Gaming',
    price: `${(15 + (i * 1.5)).toFixed(3)}.000.000đ`,
    stock: 5 + (i * 3) % 50,
    visible: i % 5 !== 0 ? '<span class="badge-status green">Đang hiển thị</span>' : '<span class="badge-status red">Đang ẩn</span>'
}));

// 2. Dữ liệu 25 Đơn hàng
const orders = Array.from({ length: 25 }, (_, i) => {
    const statuses = ['Chưa duyệt', 'Đã duyệt', 'Đang giao', 'Hoàn thành', 'Hoàn hàng do khách', 'Hoàn hàng do shop'];
    const payStatuses = ['Đã thanh toán', 'Hoàn tiền', 'Chưa thanh toán'];
    const names = ['Nguyễn Minh Anh', 'Trần Quốc Bảo', 'Lê Hoàng Yến', 'Phạm Gia Huy', 'Đỗ Quỳnh Nga', 'Hoàng Văn Nam'];
    const addresses = ['123 Nguyễn Huệ, Q.1, TP.HCM', '45 Lê Duẩn, Q.1, TP.HCM', '88 CMT8, Q.3, TP.HCM', '12 Phan Xích Long, Q.PN, TP.HCM'];
    const timestamps = 1790000000000 + (i * 86400000); // Tăng dần thời gian
    
    return {
        id: `#DH${1050 - i}`,
        customer: names[i % names.length],
        address: addresses[i % addresses.length],
        date: `0${(i % 9) + 1}/10/2026 08:30`,
        timestamp: timestamps,
        total: `${(10 + (i * 1.2)).toFixed(3)}.000.000đ`,
        payment: i % 2 === 0 ? 'MoMo' : 'VNPay / COD',
        payStatus: payStatuses[i % payStatuses.length],
        status: statuses[i % statuses.length]
    };
});

// 3. Dữ liệu Khách hàng
const customers = Array.from({ length: 20 }, (_, i) => ({
    id: `KH${100 + i}`,
    name: `Khách Hàng ${i + 1}`,
    email: `khachhang${i + 1}@gmail.com`,
    phone: `0909${123456 + i}`,
    role: i === 0 ? 'VIP' : 'Thành viên'
}));

// 4. Dữ liệu Danh mục
const categories = Array.from({ length: 10 }, (_, i) => ({
    id: `DM${10 + i}`,
    name: `Danh mục thiết bị ${i + 1}`,
    slug: `danh-muc-device-${i + 1}`,
    count: 15 + i * 2,
    status: '<span class="badge-status green">Hoạt động</span>'
}));

// 5. Dữ liệu Thống kê
const stats = Array.from({ length: 15 }, (_, i) => ({
    date: `${15 - i}/10/2026`,
    orders: 12 + (i * 3) % 25,
    revenue: `${(45 + (i * 5)).toFixed(3)}.000.000đ`
}));

// Render đơn hàng chờ xử lý (Sắp xếp tăng dần theo thời gian)
function renderPendingOrders() {
    const pendingList = orders
        .filter(o => o.status === 'Chưa duyệt' || o.status === 'Đang giao')
        .sort((a, b) => a.timestamp - b.timestamp)
        .slice(0, 5);

    const tbody = document.getElementById('pending-orders-tbody');
    tbody.innerHTML = pendingList.map(o => `
        <tr>
            <td><strong>${o.id}</strong></td>
            <td>
                <div style="font-size: 0.95rem; font-weight: bold; color: var(--dark-red);">${o.customer}</div>
                <div style="font-size: 0.8rem; color: #555;">${o.address}</div>
            </td>
            <td><strong style="color:#d97706;">${o.date}</strong></td>
            <td><strong>${o.total}</strong></td>
            <td><span class="badge-status yellow">${o.payStatus}</span></td>
            <td><span class="badge-status yellow">${o.status}</span></td>
        </tr>
    `).join('');
}

// Cập nhật Biểu đồ Doanh thu & Doanh số theo Tháng/Năm
function updateDashboardCharts() {
    const chartContainer = document.getElementById('chart-container');
    const mockData = [
        { label: 'Tuần 1', rev: 30, sales: 50 },
        { label: 'Tuần 2', rev: 65, sales: 75 },
        { label: 'Tuần 3', rev: 45, sales: 60 },
        { label: 'Tuần 4', rev: 85, sales: 90 }
    ];

    chartContainer.innerHTML = mockData.map(item => `
        <div style="display: flex; flex-direction: column; align-items: center; gap: 5px; height: 100%; justify-content: flex-end;">
            <div style="display: flex; gap: 6px; align-items: flex-end; height: 160px;">
                <div style="width: 18px; height: ${item.rev}%; background: var(--primary-red); border-radius: 3px 3px 0 0;" title="Doanh thu"></div>
                <div style="width: 18px; height: ${item.sales}%; background: #3b82f6; border-radius: 3px 3px 0 0;" title="Doanh số"></div>
            </div>
            <span style="font-size: 0.75rem; color: #666;">${item.label}</span>
        </div>
    `).join('');
}

// Render phân trang tự động
function renderTablePagination(data, tbodyId, pageInfoId, paginationId, renderRowFn, pageSize = 8) {
    let currentPage = 1;
    const totalPages = Math.ceil(data.length / pageSize);

    function displayPage(page) {
        currentPage = page;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginatedItems = data.slice(start, end);

        document.getElementById(tbodyId).innerHTML = paginatedItems.map(renderRowFn).join('');
        document.getElementById(pageInfoId).innerText = `Hiển thị ${start + 1}–${Math.min(end, data.length)} trong tổng số ${data.length} bản ghi`;

        let btnHtml = '';
        for (let i = 1; i <= totalPages; i++) {
            btnHtml += `<button class="${i === currentPage ? 'active' : ''}" onclick="window.paginate_${tbodyId}(${i})">${i}</button>`;
>>>>>>> 050c4cf9286cb97720593df7387164886c4f93f4
        }
        document.getElementById(paginationId).innerHTML = btnHtml;
    }

<<<<<<< HEAD
    window[`changePage_${tbodyId}`] = function(page) {
        displayPage(page);
    };

    displayPage(1);
}

window.addEventListener('DOMContentLoaded', () => {
    // 1. Sản phẩm chuẩn ảnh
    const productsData = [
        { name: 'iPhone 16 Pro Max', sku: 'IP16PM-256', cat: 'Điện thoại', price: '34.990.000đ', stock: '18 sp', status: '<span class="badge-status green">Đang bán</span>' },
        { name: 'ASUS TUF Gaming A15', sku: 'ASUS-TUF-A15', cat: 'Laptop', price: '21.490.000đ', stock: '7 sp', status: '<span class="badge-status green">Đang bán</span>' },
        { name: 'Samsung Galaxy S25', sku: 'SGS25-256', cat: 'Điện thoại', price: '22.990.000đ', stock: '3 sp', status: '<span class="badge-status yellow">Sắp hết hàng</span>' },
        { name: 'Màn hình LG UltraGear', sku: 'LG-27GR', cat: 'Màn hình', price: '6.490.000đ', stock: '14 sp', status: '<span class="badge-status green">Đang bán</span>' },
        { name: 'Tai nghe Sony WH-1000XM5', sku: 'SONY-XM5', cat: 'Phụ kiện', price: '7.990.000đ', stock: '0 sp', status: '<span class="badge-status red">Hết hàng</span>' },
        { name: 'Laptop Lenovo Legion 5', sku: 'LEN-LEG5', cat: 'Laptop', price: '26.990.000đ', stock: '9 sp', status: '<span class="badge-status green">Đang bán</span>' }
    ];
    for (let i = 7; i <= 30; i++) {
        productsData.push({ name: `PC Gaming Vortex ${i}`, sku: `SKU-${1000+i}`, cat: 'PC Gaming', price: '25.000.000đ', stock: '10 sp', status: '<span class="badge-status green">Đang bán</span>' });
    }
    renderPaginationTable(productsData, 'product-tbody', 'product-page-info', 'product-pagination', (item) => `
        <tr>
            <td><strong>${item.name}</strong><br><small style="color:#888">SKU: ${item.sku}</small></td>
            <td>${item.cat}</td>
            <td><strong>${item.price}</strong></td>
            <td>${item.stock}</td>
            <td>${item.status}</td>
            <td class="action-links">
                <span onclick="openEditForm('san-pham')" title="Sửa">✏️</span>
                <span onclick="alert('Đã xóa thành công')" title="Xóa">🗑️</span>
                <span onclick="openEditForm('san-pham')" style="color:#3b82f6; font-weight:bold;">Chi tiết</span>
            </td>
        </tr>
    `);

    // 2. Đơn hàng chuẩn ảnh
    const ordersData = [
        { code: '#DH1001', name: 'Nguyễn Minh Anh', date: '08/10/2026', price: '24.990.000đ', pay: 'COD', status: '<span class="badge-status yellow">Chờ xác nhận</span>' },
        { code: '#DH1002', name: 'Trần Hoàng Nam', date: '08/10/2026', price: '18.500.000đ', pay: 'MoMo', status: '<span class="badge-status blue">Đang giao</span>' },
        { code: '#DH1003', name: 'Lê Thu Hà', date: '07/10/2026', price: '2.490.000đ', pay: 'VNPay', status: '<span class="badge-status green">Hoàn thành</span>' },
        { code: '#DH1004', name: 'Phạm Quốc Bảo', date: '07/10/2026', price: '9.990.000đ', pay: 'COD', status: '<span class="badge-status red">Đã hủy</span>' },
        { code: '#DH1005', name: 'Đỗ Gia Huy', date: '06/10/2026', price: '32.900.000đ', pay: 'Chuyển khoản', status: '<span class="badge-status blue">Đang giao</span>' },
        { code: '#DH1006', name: 'Vũ Ngọc Linh', date: '06/10/2026', price: '1.890.000đ', pay: 'MoMo', status: '<span class="badge-status green">Hoàn thành</span>' }
    ];
    for (let i = 7; i <= 30; i++) {
        ordersData.push({ code: `#DH10${i}`, name: `Khách hàng ${i}`, date: '05/10/2026', price: '5.000.000đ', pay: 'COD', status: '<span class="badge-status green">Hoàn thành</span>' });
    }
    renderPaginationTable(ordersData, 'order-tbody', 'order-page-info', 'order-pagination', (item) => `
        <tr>
            <td><strong>${item.code}</strong><br><small style="color:#888">${item.name}</small></td>
            <td>${item.date}</td>
            <td><strong>${item.price}</strong></td>
            <td>${item.pay}</td>
            <td>${item.status}</td>
            <td class="action-links">
                <span style="color:#888">•••</span>
                <span onclick="openEditForm('don-hang')" style="color:#3b82f6; font-weight:bold;">Chi tiết</span>
            </td>
        </tr>
    `);

    // 3. Khách hàng
    const customerData = [];
    for (let i = 1; i <= 30; i++) { customerData.push({ id: `US10${i}`, name: `Khách hàng ${i}`, email: `user${i}@gmail.com`, phone: `09881234${i}` }); }
    renderPaginationTable(customerData, 'customer-tbody', 'customer-page-info', 'customer-pagination', (item) => `
        <tr><td>${item.id}</td><td><strong>${item.name}</strong></td><td>${item.email}</td><td>${item.phone}</td><td>Thành viên</td><td class="action-links"><span onclick="openEditForm('khach-hang')">✏️</span><span>🗑️</span></td></tr>
    `);

    // 4. Danh mục
    const categoryData = [];
    for (let i = 1; i <= 30; i++) { categoryData.push({ id: `CAT${i}`, name: `Danh mục sản phẩm ${i}`, slug: `danh-muc-${i}`, count: `${5+i} sp` }); }
    renderPaginationTable(categoryData, 'category-tbody', 'category-page-info', 'category-pagination', (item) => `
        <tr><td>${item.id}</td><td><strong>${item.name}</strong></td><td>${item.slug}</td><td>${item.count}</td><td><span class="badge-status green">Hiển thị</span></td><td class="action-links"><span onclick="openEditForm('danh-muc')">✏️</span><span>🗑️</span></td></tr>
    `);

    // 5. Thống kê
    const statsData = [];
    for (let i = 1; i <= 30; i++) { statsData.push({ date: `${i}/10/2026`, orders: `${10+i} đơn`, rev: `${(40+i*2).toFixed(3)}.000đ` }); }
    renderPaginationTable(statsData, 'stats-tbody', 'stats-page-info', 'stats-pagination', (item) => `
        <tr><td>${item.date}</td><td>${item.orders}</td><td><strong>${item.rev}</strong></td></tr>
    `);
=======
    window[`paginate_${tbodyId}`] = displayPage;
    displayPage(1);
}

// Khởi chạy khi trang tải xong
window.addEventListener('DOMContentLoaded', () => {
    renderPendingOrders();
    updateDashboardCharts();

    // Phân trang Sản phẩm & Biến thể
    renderTablePagination(products, 'product-tbody', 'product-page-info', 'product-pagination', p => `
        <tr>
            <td><strong>${p.name}</strong></td>
            <td>${p.sku}</td>
            <td>${p.category}</td>
            <td>${p.price}</td>
            <td>${p.stock}</td>
            <td>${p.visible}</td>
            <td><button class="btn-outline-sm" style="color:var(--primary-red); border-color:var(--border-red);">Ẩn / Hiện</button></td>
        </tr>
    `, 8);

    // Phân trang Đơn hàng
    renderTablePagination(orders, 'order-tbody', 'order-page-info', 'order-pagination', o => `
        <tr>
            <td>
                <div style="font-size: 0.8rem; color: #888;">${o.id}</div>
                <div style="font-size: 0.95rem; font-weight: bold; color: var(--dark-red);">${o.customer}</div>
                <div style="font-size: 0.75rem; color: #555;">${o.address}</div>
            </td>
            <td>${o.date}</td>
            <td><strong>${o.total}</strong></td>
            <td>${o.payment}</td>
            <td><span class="badge-status ${o.payStatus === 'Đã thanh toán' ? 'green' : (o.payStatus === 'Hoàn tiền' ? 'red' : 'yellow')}">${o.payStatus}</span></td>
            <td><span class="badge-status ${o.status === 'Hoàn thành' ? 'green' : 'yellow'}">${o.status}</span></td>
            <td><button class="btn-primary-red" onclick="viewOrderDetail('${o.id}')">Xem chi tiết</button></td>
        </tr>
    `, 6);

    // Phân trang Khách hàng
    renderTablePagination(customers, 'customer-tbody', 'customer-page-info', 'customer-pagination', c => `
        <tr><td>${c.id}</td><td><strong>${c.name}</strong></td><td>${c.email}</td><td>${c.phone}</td><td>${c.role}</td></tr>
    `, 5);

    // Phân trang Danh mục
    renderTablePagination(categories, 'category-tbody', 'category-page-info', 'category-pagination', cat => `
        <tr><td>${cat.id}</td><td><strong>${cat.name}</strong></td><td>${cat.slug}</td><td>${cat.count} sản phẩm</td><td>${cat.status}</td></tr>
    `, 5);

    // Phân trang Thống kê
    renderTablePagination(stats, 'stats-tbody', 'stats-page-info', 'stats-pagination', s => `
        <tr><td>${s.date}</td><td>${s.orders} đơn hàng</td><td><strong>${s.revenue}</strong></td></tr>
    `, 5);
>>>>>>> 050c4cf9286cb97720593df7387164886c4f93f4
});