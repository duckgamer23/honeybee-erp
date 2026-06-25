// Global State Object
let state = {
  theme: 'light-mode',
  activeTab: 'dashboard',
  profile: {
    companyName: 'HoneyBee ERP System',
    companyEmail: 'support@honeybee.in',
    companyPhone: '+91 96291 39204'
  },
  orders: [
    { id: 'ORD-2026-001', customer: 'Priya Sharma', phone: '+91 98765 43210', product: 'Wild Forest Honey 500g', qty: 3, amount: 1350, payment: 'Paid', delivery: 'Delivered', date: '2026-06-20' },
    { id: 'ORD-2026-002', customer: 'Rajesh Kumar', phone: '+91 87654 32109', product: 'Manuka Honey 250g', qty: 2, amount: 2400, payment: 'Pending', delivery: 'Packing', date: '2026-06-21' },
    { id: 'ORD-2026-003', customer: 'Anita Patel', phone: '+91 76543 21098', product: 'Organic Acacia 1kg', qty: 1, amount: 890, payment: 'Paid', delivery: 'Out for Delivery', date: '2026-06-22' },
    { id: 'ORD-2026-004', customer: 'Sunita Mehta', phone: '+91 65432 10987', product: 'Neem Honey 1kg', qty: 4, amount: 2360, payment: 'Paid', delivery: 'Delivered', date: '2026-06-22' },
    { id: 'ORD-2026-005', customer: 'Arun Singh', phone: '+91 54321 09876', product: 'Tulsi Honey 500g', qty: 2, amount: 980, payment: 'Pending', delivery: 'New', date: '2026-06-23' },
    { id: 'ORD-2026-006', customer: 'Meena Joshi', phone: '+91 43210 98765', product: 'Sidr Honey 250g', qty: 1, amount: 1800, payment: 'Paid', delivery: 'Ready', date: '2026-06-24' },
    { id: 'ORD-2026-007', customer: 'Vikram Nair', phone: '+91 32109 87654', product: 'Wild Forest Honey 1kg', qty: 2, amount: 1700, payment: 'Refund', delivery: 'Delivered', date: '2026-06-24' },
    { id: 'ORD-2026-008', customer: 'Deepa Krishnan', phone: '+91 21098 76543', product: 'Raw Wildflower 500g', qty: 5, amount: 2250, payment: 'Paid', delivery: 'Packing', date: '2026-06-25' }
  ],
  employees: [
    { name: 'Kavya Reddy', role: 'Admin', contact: '+91 96291 39204', attendance: 98, since: '2022-01-15', status: 'active', avatar: 'KR' },
    { name: 'Mohammed Farhan', role: 'Sales', contact: '+918877665544', attendance: 94, since: '2023-03-10', status: 'active', avatar: 'MF' },
    { name: 'Suresh Babu', role: 'Inventory', contact: '+917766554433', attendance: 96, since: '2023-07-05', status: 'active', avatar: 'SB' },
    { name: 'Lakshmi Nair', role: 'Delivery', contact: '+916655443322', attendance: 82, since: '2024-02-20', status: 'inactive', avatar: 'LN' },
    { name: 'Amit Sharma', role: 'Sales', contact: '+915544332211', attendance: 91, since: '2025-04-01', status: 'active', avatar: 'AS' }
  ],
  inventory: [
    { product: 'Wild Forest Honey 500g', price: 450, stock: 42, category: 'Raw', status: 'In Stock' },
    { product: 'Wild Forest Honey 1kg', price: 850, stock: 18, category: 'Raw', status: 'In Stock' },
    { product: 'Organic Acacia 1kg', price: 890, stock: 3, category: 'Organic', status: 'Low Stock' },
    { product: 'Manuka Honey 250g', price: 1200, stock: 15, category: 'Premium', status: 'In Stock' },
    { product: 'Raw Wildflower 500g', price: 450, stock: 24, category: 'Raw', status: 'In Stock' },
    { product: 'Sidr Honey 250g', price: 1800, stock: 0, category: 'Premium', status: 'Out of Stock' },
    { product: 'Neem Honey 1kg', price: 590, stock: 7, category: 'Organic', status: 'In Stock' },
    { product: 'Tulsi Honey 500g', price: 490, stock: 2, category: 'Organic', status: 'Low Stock' }
  ],
  notifications: [
    { title: 'New order received', desc: 'Arun Singh placed ORD-2026-005', time: '10 mins ago', unread: true },
    { title: 'Low stock warning', desc: 'Organic Acacia 1kg has only 3 jars remaining', time: '1 hour ago', unread: true },
    { title: 'Delivery Completed', desc: 'Lakshmi Nair delivered ORD-2026-004', time: '3 hours ago', unread: false }
  ],
  filters: {
    orders: 'all',
    orderSearch: '',
    chatSearch: ''
  },
  activeChatCustomerId: 'Priya Sharma',
  extractedOrder: null,
  messages: [
    {
      customerId: 'Priya Sharma',
      phone: '+91 98765 43210',
      unread: true,
      lastTime: '3:42 PM',
      thread: [
        { sender: 'customer', text: 'Hello, I want to order 3 jars of Wild Forest Honey 500g and 2 bottles of Manuka Honey 250g. Can you ship it to 12 Ring Road, Chennai, Tamil Nadu - 600001?', time: '3:40 PM' },
        { sender: 'you', text: 'Hi Priya! Sure, we can ship that. Payment can be done via UPI.', time: '3:41 PM' },
        { sender: 'customer', text: 'I need 2 more jars of Wild Forest Honey please.', time: '3:42 PM' }
      ]
    },
    {
      customerId: 'Rajesh Kumar',
      phone: '+91 87654 32109',
      unread: false,
      lastTime: '2:15 PM',
      thread: [
        { sender: 'customer', text: 'Is my order packed?', time: '2:10 PM' },
        { sender: 'you', text: 'Hi Rajesh! Yes, it is in packing status and will be shipped shortly.', time: '2:15 PM' }
      ]
    },
    {
      customerId: 'Anita Patel',
      phone: '+91 76543 21098',
      unread: true,
      lastTime: '1:05 PM',
      thread: [
        { sender: 'customer', text: 'Sent the payment via UPI. Please check.', time: '1:05 PM' }
      ]
    },
    {
      customerId: 'Venkat Raman',
      phone: '+91 96291 39204',
      unread: false,
      lastTime: 'Yesterday',
      thread: [
        { sender: 'customer', text: 'Hi, do you have Wild Forest Honey 1kg in stock?', time: '5:10 PM' },
        { sender: 'you', text: 'Yes, we do!', time: '5:12 PM' },
        { sender: 'customer', text: 'Great, please send 2 jars of Wild Forest Honey 1kg and 1 jar of Organic Acacia 1kg. Deliver to 45 Green Avenue, Chennai. I will pay via UPI.', time: '5:15 PM' },
        { sender: 'customer', text: 'Please confirm the order.', time: '5:16 PM' }
      ]
    }
  ]
};

// LocalStorage Helper
const initialState = JSON.parse(JSON.stringify(state));

function saveState() {
  localStorage.setItem('honeybee_erp_state', JSON.stringify(state));
}

function loadState() {
  const local = localStorage.getItem('honeybee_erp_state');
  if (local) {
    try {
      const loaded = JSON.parse(local);
      // Merge loaded state with initial state to support migrations / new fields
      state = Object.assign({}, initialState, loaded);
    } catch (e) {
      console.error("Error loading state", e);
    }
  }
  // Defensive fallbacks to ensure new state schema fields are never undefined/null
  if (!state.messages || !Array.isArray(state.messages)) {
    state.messages = JSON.parse(JSON.stringify(initialState.messages));
  }
  if (!state.activeChatCustomerId) {
    state.activeChatCustomerId = initialState.activeChatCustomerId;
  }
  if (!state.orders || !Array.isArray(state.orders)) {
    state.orders = JSON.parse(JSON.stringify(initialState.orders));
  }
  if (!state.employees || !Array.isArray(state.employees)) {
    state.employees = JSON.parse(JSON.stringify(initialState.employees));
  }
  if (!state.inventory || !Array.isArray(state.inventory)) {
    state.inventory = JSON.parse(JSON.stringify(initialState.inventory));
  }
  if (!state.notifications || !Array.isArray(state.notifications)) {
    state.notifications = JSON.parse(JSON.stringify(initialState.notifications));
  }
  if (!state.profile) {
    state.profile = JSON.parse(JSON.stringify(initialState.profile));
  }
  // Migrate Venkat Raman's phone number if it has the old value in saved state
  if (state.messages && Array.isArray(state.messages)) {
    state.messages.forEach(m => {
      if (m.customerId === 'Venkat Raman' && m.phone === '+91 91543 21098') {
        m.phone = '+91 96291 39204';
      }
    });
  }
  // Migrate Kavya Reddy's phone number if it has the old value in saved state
  if (state.employees && Array.isArray(state.employees)) {
    const adminEmp = state.employees.find(e => e.name === 'Kavya Reddy');
    if (adminEmp && (adminEmp.contact === '+919988776655' || adminEmp.contact === '+91 99887 76655')) {
      adminEmp.contact = '+91 96291 39204';
    }
  }
}

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  initTheme();
  bindEvents();
  changeTab(state.activeTab);
  updateAllViews();
});

// Theme Setup
function initTheme() {
  if (state.theme === 'dark-mode') {
    document.body.classList.add('dark-mode');
    document.body.classList.remove('light-mode');
  } else {
    document.body.classList.add('light-mode');
    document.body.classList.remove('dark-mode');
  }
}

function toggleTheme() {
  if (document.body.classList.contains('light-mode')) {
    document.body.classList.replace('light-mode', 'dark-mode');
    state.theme = 'dark-mode';
  } else {
    document.body.classList.replace('dark-mode', 'light-mode');
    state.theme = 'light-mode';
  }
  saveState();
  updateCharts(); // Redraw charts for appropriate color contrast
}

// Binding DOM Listeners
function bindEvents() {
  // Sidebar toggler
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  toggleBtn.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
  });

  // Dark Mode Toggle
  document.getElementById('theme-toggle-btn').addEventListener('click', toggleTheme);

  // Notifications dropdown
  const notifBtn = document.getElementById('notif-btn');
  const notifDropdown = document.getElementById('notif-dropdown');
  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('show');
    // Mark notifications as read when opening dropdown
    state.notifications.forEach(n => n.unread = false);
    document.querySelector('.badge-dot').style.display = 'none';
    saveState();
    renderNotifications();
  });

  document.addEventListener('click', () => {
    notifDropdown.classList.remove('show');
  });

  // Sidebar navigation menu
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.getAttribute('data-tab');
      changeTab(tab);
    });
  });

  // Global search input
  const globalSearch = document.getElementById('global-search');
  globalSearch.addEventListener('input', (e) => {
    const val = e.target.value.toLowerCase();
    state.filters.orderSearch = val;
    // Auto shift to orders view if searching
    if (state.activeTab !== 'orders' && val !== '') {
      changeTab('orders');
    }
    const orderSearchInput = document.getElementById('order-search-input');
    if (orderSearchInput) orderSearchInput.value = e.target.value;
    renderOrders();
  });

  // Orders Search input
  const orderSearchInput = document.getElementById('order-search-input');
  orderSearchInput.addEventListener('input', (e) => {
    state.filters.orderSearch = e.target.value.toLowerCase();
    globalSearch.value = e.target.value;
    renderOrders();
  });

  // Orders Filter chips
  const chips = document.querySelectorAll('#orders-filter-chips .chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.filters.orders = chip.getAttribute('data-filter');
      renderOrders();
    });
  });

  // Modal actions (Orders)
  const openOrderModals = document.querySelectorAll('.open-new-order-modal');
  openOrderModals.forEach(btn => {
    btn.addEventListener('click', () => openOrderModal());
  });

  document.getElementById('close-order-modal-btn').addEventListener('click', closeOrderModal);
  document.getElementById('cancel-order-btn').addEventListener('click', closeOrderModal);
  document.getElementById('order-form').addEventListener('submit', handleOrderSubmit);
  document.getElementById('export-orders-btn').addEventListener('click', exportOrdersToCSV);
  document.getElementById('export-report-btn').addEventListener('click', exportReportToCSV);

  document.getElementById('close-order-view-btn').addEventListener('click', () => document.getElementById('order-view-modal').classList.remove('show'));
  document.getElementById('close-order-view-footer-btn').addEventListener('click', () => document.getElementById('order-view-modal').classList.remove('show'));

  // Modal actions (A4 Invoice Preview)
  const closeInvBtn = document.getElementById('close-invoice-modal-btn');
  if (closeInvBtn) {
    closeInvBtn.addEventListener('click', () => document.getElementById('invoice-modal').classList.remove('show'));
  }
  const closeInvFooterBtn = document.getElementById('close-invoice-modal-footer-btn');
  if (closeInvFooterBtn) {
    closeInvFooterBtn.addEventListener('click', () => document.getElementById('invoice-modal').classList.remove('show'));
  }

  // Settings Profile Save
  const profileForm = document.getElementById('settings-profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', saveProfile);
  }

  // Modal actions (Employees)
  document.getElementById('add-employee-trigger-btn').addEventListener('click', () => {
    document.getElementById('employee-modal').classList.add('show');
  });
  document.getElementById('close-employee-modal-btn').addEventListener('click', () => document.getElementById('employee-modal').classList.remove('show'));
  document.getElementById('cancel-employee-btn').addEventListener('click', () => document.getElementById('employee-modal').classList.remove('show'));
  document.getElementById('employee-form').addEventListener('submit', handleEmployeeSubmit);

  // Modal actions (Driver assignment)
  document.getElementById('assign-driver-trigger-btn').addEventListener('click', openDriverModal);
  document.getElementById('close-driver-modal-btn').addEventListener('click', () => document.getElementById('driver-modal').classList.remove('show'));
  document.getElementById('cancel-driver-btn').addEventListener('click', () => document.getElementById('driver-modal').classList.remove('show'));
  document.getElementById('driver-form').addEventListener('submit', handleDriverSubmit);

  // View All Orders Link from Dashboard
  document.getElementById('view-all-orders-link').addEventListener('click', (e) => {
    e.preventDefault();
    changeTab('orders');
  });

  // Modal actions (Billing - Create Invoice)
  const newInvoiceBtn = document.getElementById('new-invoice-btn');
  if (newInvoiceBtn) {
    newInvoiceBtn.addEventListener('click', () => openOrderModal());
  }

  // WhatsApp Messaging Event Bindings
  const sendBtn = document.getElementById('chat-send-btn');
  if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
  }

  const msgInput = document.getElementById('chat-message-input');
  if (msgInput) {
    msgInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  const chatSearch = document.getElementById('chat-search-input');
  if (chatSearch) {
    chatSearch.addEventListener('input', (e) => {
      state.filters.chatSearch = e.target.value.toLowerCase();
      renderMessagesListOnly();
    });
  }

  const aiExtractBtn = document.getElementById('ai-extract-btn');
  if (aiExtractBtn) {
    aiExtractBtn.addEventListener('click', runAIExtraction);
  }
}

// Router Logic
function changeTab(tabName) {
  state.activeTab = tabName;
  saveState();

  // Update navigation items active state
  const menuItems = document.querySelectorAll('.menu-item');
  menuItems.forEach(item => {
    if (item.getAttribute('data-tab') === tabName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Switch View containers
  const views = document.querySelectorAll('.tab-view');
  views.forEach(view => {
    if (view.getAttribute('id') === `view-${tabName}`) {
      view.classList.add('active');
    } else {
      view.classList.remove('active');
    }
  });

  updateAllViews();
}

// Main View Renders Coordinator
function updateAllViews() {
  updateStats();
  renderNotifications();

  if (state.activeTab === 'dashboard') {
    renderDashboard();
  } else if (state.activeTab === 'orders') {
    renderOrders();
  } else if (state.activeTab === 'messages') {
    renderMessages();
  } else if (state.activeTab === 'delivery') {
    renderDelivery();
  } else if (state.activeTab === 'employees') {
    renderEmployees();
  } else if (state.activeTab === 'inventory') {
    renderInventory();
  } else if (state.activeTab === 'customers') {
    renderCustomers();
  } else if (state.activeTab === 'billing') {
    renderBilling();
  } else if (state.activeTab === 'payments') {
    renderPayments();
  } else if (state.activeTab === 'reports') {
    renderReports();
  } else if (state.activeTab === 'settings') {
    renderSettings();
  }
}

// Stats Calculation
function updateStats() {
  // Update badges
  const orderCount = state.orders.length;
  document.getElementById('orders-badge-count').textContent = orderCount;

  const unreadMsgCount = state.messages.filter(m => m.unread).length;
  const msgBadge = document.getElementById('messages-badge-count');
  if (msgBadge) {
    msgBadge.textContent = unreadMsgCount;
    msgBadge.style.display = unreadMsgCount > 0 ? 'inline-block' : 'none';
  }

  // Calculate Dashboard counters
  const totalSales = state.orders
    .filter(o => o.payment !== 'Refund')
    .reduce((sum, o) => sum + o.amount, 0);

  const revenueJun = state.orders
    .filter(o => o.payment === 'Paid' && o.date.startsWith('2026-06'))
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingCount = state.orders
    .filter(o => o.delivery !== 'Delivered' && o.payment !== 'Refund')
    .length;

  const deliveredCount = state.orders
    .filter(o => o.delivery === 'Delivered')
    .length;

  const lowStockCount = state.inventory
    .filter(i => i.stock <= 3)
    .length;

  // Set values on Dashboard
  document.getElementById('kpi-today-count').textContent = state.orders.filter(o => o.date === '2026-06-25').length + 20; // adding mock base
  document.getElementById('kpi-sales-sum').textContent = `₹${totalSales.toLocaleString('en-IN')}`;
  document.getElementById('kpi-revenue-sum').textContent = `₹${revenueJun.toLocaleString('en-IN')}`;
  document.getElementById('kpi-pending-count').textContent = pendingCount;
  document.getElementById('kpi-delivered-count').textContent = deliveredCount;
  document.getElementById('kpi-stock-count').textContent = lowStockCount;

  // Set values on Employees
  const totalEmployees = state.employees.length;
  const activeEmployees = state.employees.filter(e => e.status === 'active').length;
  const inactiveEmployees = totalEmployees - activeEmployees;
  const avgAttendance = Math.round(state.employees.reduce((sum, e) => sum + e.attendance, 0) / totalEmployees);

  if (document.getElementById('emp-stat-total')) {
    document.getElementById('emp-stat-total').textContent = totalEmployees;
    document.getElementById('emp-stat-active').textContent = activeEmployees;
    document.getElementById('emp-stat-inactive').textContent = inactiveEmployees;
    document.getElementById('emp-stat-attendance').textContent = `${avgAttendance}%`;
  }
}

// Notification Drawer Renderer
function renderNotifications() {
  const list = document.getElementById('notif-list');
  list.innerHTML = '';
  
  let unreadCount = 0;
  state.notifications.forEach(n => {
    if (n.unread) unreadCount++;
    list.innerHTML += `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <div class="notif-title font-semibold">${n.title}</div>
        <div class="notif-desc">${n.desc}</div>
        <div class="notif-time">${n.time}</div>
      </div>
    `;
  });

  const badgeDot = document.querySelector('.badge-dot');
  if (unreadCount > 0) {
    badgeDot.style.display = 'block';
  } else {
    badgeDot.style.display = 'none';
  }
}

// ---------------- DASHBOARD VIEW RENDERING ----------------
function renderDashboard() {
  // Update Date
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  document.getElementById('dashboard-date').textContent = new Date('2026-06-25').toLocaleDateString('en-US', options);

  // Render recent orders table (max 5 rows)
  const tbody = document.getElementById('dashboard-recent-orders-table-body');
  tbody.innerHTML = '';

  const recent = [...state.orders].reverse().slice(0, 5);
  recent.forEach(order => {
    const payBadge = getBadgeStyle(order.payment);
    const delBadge = getBadgeStyle(order.delivery);
    tbody.innerHTML += `
      <tr>
        <td><a href="#" class="id-link font-bold" onclick="viewOrder('${order.id}'); event.preventDefault();">${order.id}</a></td>
        <td class="font-semibold">${order.customer}</td>
        <td>${order.product}</td>
        <td class="font-bold">₹${order.amount.toLocaleString('en-IN')}</td>
        <td><span class="badge ${payBadge}">${order.payment}</span></td>
        <td><span class="badge ${delBadge}">${order.delivery}</span></td>
      </tr>
    `;
  });

  updateCharts();
}

// Render dynamic SVGs for charts
function updateCharts() {
  renderRevenueExpensesChart();
  renderTopProductsChart();
  renderMonthlyOrdersChart();
}

function renderRevenueExpensesChart() {
  const container = document.getElementById('revenue-expenses-chart-container');
  if (!container) return;

  const isDarkMode = document.body.classList.contains('dark-mode');
  const lineColRev = isDarkMode ? '#81C784' : '#2E7D32';
  const lineColExp = isDarkMode ? '#FFD54F' : '#F4B400';
  const textCol = isDarkMode ? '#94A3B8' : '#64748B';
  const gridCol = isDarkMode ? '#1E293B' : '#E2E8F0';

  // Monthly values
  const revPoints = [35, 31, 42, 39, 53, 51]; // values in thousands
  const expPoints = [21, 19, 24, 22, 25, 23];

  const width = container.clientWidth || 500;
  const height = 200;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  // Max value calculation
  const maxVal = 60; // 60k

  // Generate grid SVG lines
  let gridLines = '';
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
    gridLines += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="${gridCol}" stroke-dasharray="3,3" />
      <text x="${paddingLeft - 8}" y="${y + 4}" fill="${textCol}" font-size="9" text-anchor="end">${val}K</text>
    `;
  }

  // Generate paths coordinates
  const pointsToPath = (arr) => {
    return arr.map((val, idx) => {
      const x = paddingLeft + (idx / (arr.length - 1)) * chartWidth;
      const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
      return { x, y };
    });
  };

  const pRev = pointsToPath(revPoints);
  const pExp = pointsToPath(expPoints);

  const buildPathString = (coords) => `M ${coords.map(c => `${c.x} ${c.y}`).join(' L ')}`;
  const buildAreaPathString = (coords) => `M ${coords[0].x} ${paddingTop + chartHeight} L ${coords.map(c => `${c.x} ${c.y}`).join(' L ')} L ${coords[coords.length-1].x} ${paddingTop + chartHeight} Z`;

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  let xLabels = '';
  months.forEach((m, idx) => {
    const x = paddingLeft + (idx / (months.length - 1)) * chartWidth;
    xLabels += `<text x="${x}" y="${height - 10}" fill="${textCol}" font-size="10" text-anchor="middle">${m}</text>`;
  });

  // Generate dots and hover zones
  let hoverElements = '';
  pRev.forEach((c, idx) => {
    hoverElements += `
      <circle cx="${c.x}" cy="${c.y}" r="4" fill="${lineColRev}" stroke="#fff" stroke-width="1.5"/>
      <circle cx="${pExp[idx].x}" cy="${pExp[idx].y}" r="4" fill="${lineColExp}" stroke="#fff" stroke-width="1.5"/>
    `;
  });

  container.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="grad-rev" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${lineColRev}" stop-opacity="0.15" />
          <stop offset="100%" stop-color="${lineColRev}" stop-opacity="0" />
        </linearGradient>
        <linearGradient id="grad-exp" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${lineColExp}" stop-opacity="0.15" />
          <stop offset="100%" stop-color="${lineColExp}" stop-opacity="0" />
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${buildAreaPathString(pRev)}" fill="url(#grad-rev)"/>
      <path d="${buildAreaPathString(pExp)}" fill="url(#grad-exp)"/>
      <path d="${buildPathString(pRev)}" fill="none" stroke="${lineColRev}" stroke-width="3" stroke-linecap="round"/>
      <path d="${buildPathString(pExp)}" fill="none" stroke="${lineColExp}" stroke-width="3" stroke-linecap="round"/>
      ${hoverElements}
      ${xLabels}
    </svg>
  `;
}

function renderTopProductsChart() {
  const container = document.getElementById('top-products-chart-container');
  const legend = document.getElementById('donut-legend-container');
  if (!container || !legend) return;

  // Volumes
  const products = [
    { name: 'Wild Forest Honey', percentage: 35, color: '#F4B400' },
    { name: 'Organic Acacia', percentage: 25, color: '#2E7D32' },
    { name: 'Manuka Honey', percentage: 20, color: '#E65100' },
    { name: 'Raw Wildflower', percentage: 12, color: '#81C784' },
    { name: 'Sidr Honey', percentage: 8, color: '#6A1B9A' }
  ];

  let cumulativePercent = 0;
  let svgCircles = '';
  const r = 50;
  const cx = 100;
  const cy = 100;
  const circumference = 2 * Math.PI * r;

  products.forEach(p => {
    const strokeDash = (p.percentage / 100) * circumference;
    const strokeOffset = circumference - ((p.percentage / 100) * circumference) + (cumulativePercent / 100) * circumference;
    
    // Rotate circle by -90 deg so it starts from top
    svgCircles += `
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="transparent" 
              stroke="${p.color}" stroke-width="20"
              stroke-dasharray="${strokeDash} ${circumference - strokeDash}"
              stroke-dashoffset="-${(cumulativePercent / 100) * circumference}"
              transform="rotate(-90 ${cx} ${cy})"
              style="transition: stroke-width 0.2s;"
              onmouseover="this.setAttribute('stroke-width', '25')"
              onmouseout="this.setAttribute('stroke-width', '20')"/>
    `;
    cumulativePercent += p.percentage;
  });

  const isDarkMode = document.body.classList.contains('dark-mode');
  const textCol = isDarkMode ? '#FFF' : '#1E293B';

  container.innerHTML = `
    <svg width="180" height="180" viewBox="0 0 200 200">
      ${svgCircles}
      <circle cx="${cx}" cy="${cy}" r="38" fill="${isDarkMode ? '#151D18' : '#fff'}" />
      <text x="${cx}" y="${cy - 4}" fill="${textCol}" font-size="16" font-weight="800" text-anchor="middle">100%</text>
      <text x="${cx}" y="${cy + 12}" fill="${state.theme === 'dark-mode' ? '#94A3B8' : '#64748B'}" font-size="9" font-weight="600" text-anchor="middle">TOTAL VOL</text>
    </svg>
  `;

  // Render Legend
  legend.innerHTML = '';
  products.forEach(p => {
    legend.innerHTML += `
      <div class="donut-legend-item">
        <div class="donut-label-wrapper">
          <span class="legend-dot" style="background-color: ${p.color}"></span>
          <span class="text-secondary">${p.name}</span>
        </div>
        <span class="donut-percentage font-bold">${p.percentage}%</span>
      </div>
    `;
  });
}

function renderMonthlyOrdersChart() {
  const container = document.getElementById('monthly-orders-chart-container');
  if (!container) return;

  const ordersData = [70, 55, 85, 78, 95, 90];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  const width = container.clientWidth || 300;
  const height = 180;
  const paddingLeft = 30;
  const paddingRight = 10;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;
  const maxVal = 100;

  const isDarkMode = document.body.classList.contains('dark-mode');
  const gridCol = isDarkMode ? '#1E293B' : '#E2E8F0';
  const textCol = isDarkMode ? '#94A3B8' : '#64748B';

  // Grid lines
  let gridLines = '';
  for (let i = 0; i <= 4; i++) {
    const val = (maxVal / 4) * i;
    const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
    gridLines += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="${gridCol}" stroke-dasharray="3,3" />
      <text x="${paddingLeft - 6}" y="${y + 3}" fill="${textCol}" font-size="8" text-anchor="end">${val}</text>
    `;
  }

  // Draw Bars
  let bars = '';
  const barWidth = (chartWidth / ordersData.length) * 0.55;
  const colSpacing = chartWidth / ordersData.length;

  ordersData.forEach((val, idx) => {
    const barHeight = (val / maxVal) * chartHeight;
    const x = paddingLeft + idx * colSpacing + (colSpacing - barWidth) / 2;
    const y = paddingTop + chartHeight - barHeight;

    bars += `
      <g>
        <rect x="${x}" y="${y}" width="${barWidth}" height="${barHeight}" fill="var(--honey-gold)" rx="3" ry="3"
              style="transition: fill 0.2s; cursor: pointer;"
              onmouseover="this.setAttribute('fill', 'var(--honey-gold-hover)')"
              onmouseout="this.setAttribute('fill', 'var(--honey-gold)')"/>
        <text x="${x + barWidth/2}" y="${height - 10}" fill="${textCol}" font-size="10" text-anchor="middle">${months[idx]}</text>
        <text x="${x + barWidth/2}" y="${y - 4}" fill="${isDarkMode ? '#fff' : '#1E293B'}" font-size="9" font-weight="700" text-anchor="middle">${val}</text>
      </g>
    `;
  });

  container.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      ${gridLines}
      ${bars}
    </svg>
  `;
}

// ---------------- ORDERS VIEW RENDERING ----------------
function renderOrders() {
  const tbody = document.getElementById('orders-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  // Filter & Search Logic
  let filtered = [...state.orders];

  if (state.filters.orders !== 'all') {
    if (state.filters.orders === 'Delivered') {
      filtered = filtered.filter(o => o.delivery === 'Delivered');
    } else {
      filtered = filtered.filter(o => o.payment === state.filters.orders);
    }
  }

  if (state.filters.orderSearch) {
    filtered = filtered.filter(o => 
      o.customer.toLowerCase().includes(state.filters.orderSearch) ||
      o.product.toLowerCase().includes(state.filters.orderSearch) ||
      o.id.toLowerCase().includes(state.filters.orderSearch)
    );
  }

  // Update label
  document.getElementById('orders-total-label').textContent = `${filtered.length} total orders`;
  document.getElementById('orders-pagination-info').textContent = `Showing ${filtered.length} of ${filtered.length} orders`;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; padding: 30px;" class="text-secondary">No matching orders found.</td></tr>`;
    return;
  }

  filtered.reverse().forEach(order => {
    const payBadge = getBadgeStyle(order.payment);
    const delBadge = getBadgeStyle(order.delivery);
    tbody.innerHTML += `
      <tr>
        <td><a href="#" class="id-link font-bold" onclick="viewOrder('${order.id}'); event.preventDefault();">${order.id}</a></td>
        <td class="font-semibold">${order.customer}</td>
        <td>${order.phone}</td>
        <td>${order.product}</td>
        <td>${order.qty}</td>
        <td class="font-bold">₹${order.amount.toLocaleString('en-IN')}</td>
        <td><span class="badge ${payBadge}">${order.payment}</span></td>
        <td><span class="badge ${delBadge}">${order.delivery}</span></td>
        <td>${order.date}</td>
        <td class="action-buttons actions-header">
          <button class="action-btn btn-view" onclick="viewOrder('${order.id}')" aria-label="View Details">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor"/></svg>
          </button>
          <button class="action-btn btn-edit" onclick="openOrderModal('${order.id}')" aria-label="Edit Order">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/></svg>
          </button>
          <button class="action-btn btn-delete" onclick="deleteOrder('${order.id}')" aria-label="Delete Order">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>
          </button>
        </td>
      </tr>
    `;
  });
}

function getBadgeStyle(status) {
  switch(status) {
    case 'Paid': return 'badge-success';
    case 'Delivered': return 'badge-success';
    case 'Pending': return 'badge-warning';
    case 'Packing': return 'badge-warning';
    case 'Refund': return 'badge-danger';
    case 'Out for Delivery': return 'badge-info';
    case 'Ready': return 'badge-purple';
    case 'New': return 'badge-grey';
    default: return 'badge-grey';
  }
}

// ---------------- DELIVERY VIEW RENDERING (KANBAN) ----------------
function renderDelivery() {
  const containers = {
    'New': document.getElementById('cards-new'),
    'Packing': document.getElementById('cards-packing'),
    'Ready': document.getElementById('cards-ready'),
    'Out for Delivery': document.getElementById('cards-out'),
    'Delivered': document.getElementById('cards-delivered')
  };

  if (!containers['New']) return;

  // Clear columns
  Object.keys(containers).forEach(status => {
    containers[status].innerHTML = '';
  });

  // Sort and distribute orders
  let columnCounts = { 'New': 0, 'Packing': 0, 'Ready': 0, 'Out for Delivery': 0, 'Delivered': 0 };

  state.orders.forEach(order => {
    const col = order.delivery;
    if (containers[col]) {
      columnCounts[col]++;
      
      const payBadge = getBadgeStyle(order.payment);
      containers[col].innerHTML += `
        <div class="kanban-card" draggable="true" ondragstart="dragCard(event, '${order.id}')" id="card-${order.id}">
          <div class="card-top-row">
            <span class="card-order-id font-bold">${order.id}</span>
            <span class="card-date">${order.date}</span>
          </div>
          <div class="card-cust-name">${order.customer}</div>
          <div class="card-prod-desc">${order.product}</div>
          <div class="card-bottom-row">
            <span class="card-price font-bold">₹${order.amount}</span>
            <span class="badge ${payBadge}">${order.payment}</span>
          </div>
          <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: -4px;">
            📞 ${order.phone}
          </div>
        </div>
      `;
    }
  });

  // Update counters
  document.getElementById('count-new').textContent = columnCounts['New'];
  document.getElementById('count-packing').textContent = columnCounts['Packing'];
  document.getElementById('count-ready').textContent = columnCounts['Ready'];
  document.getElementById('count-out').textContent = columnCounts['Out for Delivery'];
  document.getElementById('count-delivered').textContent = columnCounts['Delivered'];
}

// Kanban Drag and Drop logic
function dragCard(ev, orderId) {
  ev.dataTransfer.setData("text/plain", orderId);
  // Add dragging class for visuals
  setTimeout(() => {
    document.getElementById(`card-${orderId}`).style.opacity = '0.5';
  }, 0);
}

function allowDrop(ev) {
  ev.preventDefault();
  ev.currentTarget.classList.add('drag-over');
}

// Handle card drop updates
function dropCard(ev, targetStatus) {
  ev.preventDefault();
  ev.currentTarget.classList.remove('drag-over');
  
  const orderId = ev.dataTransfer.getData("text/plain");
  const card = document.getElementById(`card-${orderId}`);
  if (card) {
    card.style.opacity = '1';
  }

  const orderIndex = state.orders.findIndex(o => o.id === orderId);
  if (orderIndex > -1) {
    const oldStatus = state.orders[orderIndex].delivery;
    if (oldStatus !== targetStatus) {
      state.orders[orderIndex].delivery = targetStatus;
      
      // If delivery is completed, auto-pay or verify if Paid
      if (targetStatus === 'Delivered' && state.orders[orderIndex].payment === 'Pending') {
        // Option to trigger notification
        state.notifications.unshift({
          title: 'Order Delivered & Paid',
          desc: `${state.orders[orderIndex].customer} paid ₹${state.orders[orderIndex].amount} cash on delivery`,
          time: 'Just now',
          unread: true
        });
        state.orders[orderIndex].payment = 'Paid';
      } else {
        state.notifications.unshift({
          title: 'Order status updated',
          desc: `${orderId} moved to ${targetStatus}`,
          time: 'Just now',
          unread: true
        });
      }

      saveState();
      updateStats();
      renderDelivery();
      renderNotifications();
    }
  }
}

// Drag cancellation recovery
document.addEventListener('dragend', (e) => {
  const cards = document.querySelectorAll('.kanban-card');
  cards.forEach(c => c.style.opacity = '1');
  const columns = document.querySelectorAll('.kanban-cards-container');
  columns.forEach(col => col.classList.remove('drag-over'));
});

// ---------------- EMPLOYEES VIEW RENDERING ----------------
function renderEmployees() {
  const tbody = document.getElementById('employees-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  state.employees.forEach(emp => {
    // Determine progress fill color
    let fillClass = 'fill-green';
    if (emp.attendance < 85) fillClass = 'fill-red';
    else if (emp.attendance < 95) fillClass = 'fill-orange';

    const roleBadge = getRoleBadge(emp.role);
    const statusBadge = emp.status === 'active' ? 'badge-success' : 'badge-grey';

    tbody.innerHTML += `
      <tr>
        <td>
          <div class="employee-meta">
            <div class="avatar-circle font-bold">${emp.avatar}</div>
            <div class="employee-details">
              <span class="employee-name font-semibold">${emp.name}</span>
              <span class="employee-email">${emp.name.toLowerCase().replace(' ', '')}@honeybee.in</span>
            </div>
          </div>
        </td>
        <td><span class="badge ${roleBadge}">${emp.role}</span></td>
        <td>${emp.contact}</td>
        <td>
          <div class="progress-bar-wrapper">
            <div class="progress-bar-bg">
              <div class="progress-bar-fill ${fillClass}" style="width: ${emp.attendance}%"></div>
            </div>
            <span class="progress-percent font-bold">${emp.attendance}%</span>
          </div>
        </td>
        <td>${emp.since}</td>
        <td><span class="badge ${statusBadge}">${emp.status}</span></td>
        <td class="action-buttons actions-header">
          <button class="action-btn btn-view" onclick="alert('Viewing employee files for: ${emp.name}')" aria-label="View Info">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" fill="currentColor"/></svg>
          </button>
          <button class="action-btn btn-edit" onclick="alert('Editing profile details for: ${emp.name}')" aria-label="Edit Profile">
            <svg viewBox="0 0 24 24" width="16" height="16"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor"/></svg>
          </button>
        </td>
      </tr>
    `;
  });
}

function getRoleBadge(role) {
  switch(role) {
    case 'Admin': return 'badge-danger';
    case 'Sales': return 'badge-info';
    case 'Inventory': return 'badge-warning';
    case 'Delivery': return 'badge-success';
    default: return 'badge-grey';
  }
}

// ---------------- INVENTORY VIEW RENDERING ----------------
function renderInventory() {
  const grid = document.getElementById('inventory-items-grid');
  if (!grid) return;

  grid.innerHTML = '';

  state.inventory.forEach(item => {
    let statusClass = 'badge-success';
    if (item.stock === 0) statusClass = 'badge-danger';
    else if (item.stock <= 3) statusClass = 'badge-warning';

    grid.innerHTML += `
      <div class="inventory-card card glass">
        <div class="inv-badge-row">
          <span class="badge badge-grey">${item.category}</span>
          <span class="badge ${statusClass}">${item.status}</span>
        </div>
        <div class="inv-honey-jar">
          <svg viewBox="0 0 24 24" width="48" height="48">
            <path d="M12 3a3 3 0 0 0-3 3v1h6V6a3 3 0 0 0-3-3zM8 7v1h8V7H8zm-2 2v2c0 4 3 6.5 6 6.5s6-2.5 6-6.5V9H6zm6 11c-3.3 0-6-1.7-6-4h12c0 2.3-2.7 4-6 4z" fill="currentColor"/>
          </svg>
        </div>
        <div class="inv-title">${item.product}</div>
        <div class="inv-stock-detail">
          <span>In Stock:</span>
          <span class="font-bold text-main">${item.stock} items</span>
        </div>
        <div class="inv-footer">
          <span class="inv-price font-bold">₹${item.price}</span>
          <div style="display:flex; gap:6px;">
            <button class="btn btn-secondary btn-sm" onclick="restockItem('${item.product}')">Restock</button>
            <button class="btn btn-danger btn-sm" onclick="deleteInventoryItem('${item.product}')" style="padding: 6px 8px; display:flex; align-items:center; justify-content:center;" aria-label="Delete Item">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/></svg>
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

function restockItem(productName) {
  const item = state.inventory.find(i => i.product === productName);
  if (item) {
    item.stock += 10;
    item.status = 'In Stock';
    state.notifications.unshift({
      title: 'Inventory Restocked',
      desc: `${productName} stock increased by 10 items`,
      time: 'Just now',
      unread: true
    });
    saveState();
    updateAllViews();
  }
}

// ---------------- CUSTOMERS VIEW RENDERING ----------------
function renderCustomers() {
  const tbody = document.getElementById('customers-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  // Aggregate dynamically from orders
  const customerMap = {};
  state.orders.forEach(o => {
    if (!customerMap[o.customer]) {
      customerMap[o.customer] = {
        name: o.customer,
        email: `${o.customer.toLowerCase().replace(' ', '')}@gmail.com`,
        phone: o.phone,
        ordersCount: 0,
        totalSpent: 0,
        lastActive: o.date
      };
    }
    customerMap[o.customer].ordersCount++;
    if (o.payment !== 'Refund') {
      customerMap[o.customer].totalSpent += o.amount;
    }
    // Track latest date
    if (new Date(o.date) > new Date(customerMap[o.customer].lastActive)) {
      customerMap[o.customer].lastActive = o.date;
    }
  });

  Object.values(customerMap).forEach(cust => {
    tbody.innerHTML += `
      <tr>
        <td class="font-semibold">${cust.name}</td>
        <td>${cust.email}</td>
        <td>${cust.phone}</td>
        <td class="font-bold">${cust.ordersCount}</td>
        <td class="font-bold">₹${cust.totalSpent.toLocaleString('en-IN')}</td>
        <td>${cust.lastActive}</td>
        <td><span class="badge badge-success">Active</span></td>
      </tr>
    `;
  });
}

// ---------------- BILLING VIEW RENDERING ----------------
function renderBilling() {
  const tbody = document.getElementById('billing-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  state.orders.forEach((o, index) => {
    const statusBadge = o.payment === 'Paid' ? 'badge-success' : (o.payment === 'Pending' ? 'badge-warning' : 'badge-danger');
    tbody.innerHTML += `
      <tr>
        <td class="font-bold">INV-2026-${String(index+101).padStart(3, '0')}</td>
        <td class="font-semibold">${o.customer}</td>
        <td>${o.date}</td>
        <td>2026-07-05</td>
        <td class="font-bold">₹${o.amount.toLocaleString('en-IN')}</td>
        <td><span class="badge ${statusBadge}">${o.payment}</span></td>
        <td><button class="btn btn-primary btn-sm" onclick="previewInvoice(${index})">Preview & Print</button></td>
      </tr>
    `;
  });
}

// ---------------- PAYMENTS VIEW RENDERING ----------------
function renderPayments() {
  const tbody = document.getElementById('payments-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';

  state.orders.forEach((o, index) => {
    const statusBadge = o.payment === 'Paid' ? 'badge-success' : (o.payment === 'Pending' ? 'badge-warning' : 'badge-danger');
    tbody.innerHTML += `
      <tr>
        <td class="font-semibold">TXN-9874${index+1023}</td>
        <td class="font-bold">${o.id}</td>
        <td>UPI / Net Banking</td>
        <td class="font-bold">₹${o.amount.toLocaleString('en-IN')}</td>
        <td>${o.date}</td>
        <td><span class="badge ${statusBadge}">${o.payment}</span></td>
      </tr>
    `;
  });
}

// ---------------- REPORTS VIEW RENDERING ----------------
function renderReports() {
  renderDetailedSalesChart();
  renderReportsPieChart();
}

function renderDetailedSalesChart() {
  const container = document.getElementById('detailed-sales-chart-container');
  if (!container) return;

  // Let's draw an SVG area graph with grid lines
  const width = container.clientWidth || 600;
  const height = 240;
  const paddingLeft = 40;
  const paddingRight = 20;
  const paddingTop = 20;
  const paddingBottom = 30;

  const chartWidth = width - paddingLeft - paddingRight;
  const chartHeight = height - paddingTop - paddingBottom;

  const data = [12000, 18500, 15000, 29000, 22000, 31000, 28000, 42000, 38000, 51000];
  const maxVal = 60000;

  // Grid lines
  let gridLines = '';
  for (let i = 0; i <= 5; i++) {
    const val = (maxVal / 5) * i;
    const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
    gridLines += `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" stroke="var(--border-color)" stroke-dasharray="3,3" />
      <text x="${paddingLeft - 8}" y="${y + 4}" fill="var(--text-secondary)" font-size="9" text-anchor="end">₹${val/1000}K</text>
    `;
  }

  // Path coordinates
  const points = data.map((val, idx) => {
    const x = paddingLeft + (idx / (data.length - 1)) * chartWidth;
    const y = paddingTop + chartHeight - (val / maxVal) * chartHeight;
    return { x, y };
  });

  const pathD = `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaD = `M ${points[0].x} ${paddingTop + chartHeight} L ${points.map(p => `${p.x} ${p.y}`).join(' L ')} L ${points[points.length-1].x} ${paddingTop + chartHeight} Z`;

  // Draw points
  let circles = '';
  points.forEach((p, i) => {
    circles += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="var(--forest-green)" stroke="#fff" stroke-width="1.5" />`;
  });

  container.innerHTML = `
    <svg width="100%" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sales-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--forest-green)" stop-opacity="0.25" />
          <stop offset="100%" stop-color="var(--forest-green)" stop-opacity="0" />
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#sales-grad)" />
      <path d="${pathD}" fill="none" stroke="var(--forest-green)" stroke-width="3" />
      ${circles}
    </svg>
  `;
}

function renderReportsPieChart() {
  const container = document.getElementById('reports-pie-chart-container');
  if (!container) return;

  // Let's render a gorgeous colored donut chart representing different organic honey categories
  const categories = [
    { name: 'Raw Monofloral', pct: 45, col: '#F4B400' },
    { name: 'Organic Blend', pct: 30, col: '#2E7D32' },
    { name: 'Premium Imported', pct: 15, col: '#E65100' },
    { name: 'Wild Infusions', pct: 10, col: '#6A1B9A' }
  ];

  let cumulativeOffset = 0;
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  let circles = '';

  categories.forEach(c => {
    const dash = (c.pct / 100) * circ;
    circles += `
      <circle cx="100" cy="100" r="${radius}" fill="transparent" 
              stroke="${c.col}" stroke-width="25"
              stroke-dasharray="${dash} ${circ - dash}"
              stroke-dashoffset="-${cumulativeOffset}"
              transform="rotate(-90 100 100)" />
    `;
    cumulativeOffset += dash;
  });

  container.innerHTML = `
    <div style="display:flex; flex-direction:column; align-items:center; width:100%; gap:20px;">
      <svg width="150" height="150" viewBox="0 0 200 200">
        ${circles}
        <circle cx="100" cy="100" r="35" fill="var(--bg-card)" />
      </svg>
      <div style="width:100%; display:flex; flex-direction:column; gap:8px;">
        ${categories.map(c => `
          <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="width:8px; height:8px; border-radius:50%; background-color:${c.col}"></span>
              <span class="text-secondary">${c.name}</span>
            </div>
            <span class="font-bold">${c.pct}%</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ---------------- ORDERS OPERATIONS ----------------
function deleteOrder(orderId) {
  if (confirm(`Are you sure you want to delete order ${orderId}?`)) {
    state.orders = state.orders.filter(o => o.id !== orderId);
    saveState();
    updateAllViews();
  }
}

// Pre-fill and open Order Form Modal
function openOrderModal(orderId = null, preFillData = null) {
  const form = document.getElementById('order-form');
  const title = document.getElementById('order-modal-title');
  form.reset();

  if (orderId) {
    // EDIT MODE
    title.textContent = 'Edit Order';
    const order = state.orders.find(o => o.id === orderId);
    if (order) {
      document.getElementById('order-form-index').value = order.id;
      document.getElementById('order-customer').value = order.customer;
      document.getElementById('order-phone').value = order.phone;
      document.getElementById('order-product').value = order.product;
      document.getElementById('order-qty').value = order.qty;
      document.getElementById('order-payment').value = order.payment;
      document.getElementById('order-delivery').value = order.delivery;
      document.getElementById('order-date').value = order.date;
    }
  } else {
    // NEW MODE
    title.textContent = 'New Order';
    document.getElementById('order-form-index').value = '';
    document.getElementById('order-date').value = new Date().toISOString().split('T')[0];
    if (preFillData) {
      document.getElementById('order-customer').value = preFillData.customer || '';
      document.getElementById('order-phone').value = preFillData.phone || '';
      document.getElementById('order-product').value = preFillData.product || 'Wild Forest Honey 500g';
      document.getElementById('order-qty').value = preFillData.qty || 1;
      document.getElementById('order-payment').value = preFillData.payment || 'Pending';
      document.getElementById('order-delivery').value = preFillData.delivery || 'New';
    }
  }

  document.getElementById('order-modal').classList.add('show');
}

function closeOrderModal() {
  document.getElementById('order-modal').classList.remove('show');
}

function handleOrderSubmit(e) {
  e.preventDefault();
  
  const orderIdInput = document.getElementById('order-form-index').value;
  const customer = document.getElementById('order-customer').value;
  const phone = document.getElementById('order-phone').value;
  const product = document.getElementById('order-product').value;
  const qty = parseInt(document.getElementById('order-qty').value);
  const payment = document.getElementById('order-payment').value;
  const delivery = document.getElementById('order-delivery').value;
  const date = document.getElementById('order-date').value;

  // Calculate pricing based on product catalog
  const catalogItem = state.inventory.find(i => i.product === product);
  const basePrice = catalogItem ? catalogItem.price : 500;
  const amount = basePrice * qty;

  if (orderIdInput) {
    // Edit existing order
    const orderIndex = state.orders.findIndex(o => o.id === orderIdInput);
    if (orderIndex > -1) {
      state.orders[orderIndex] = {
        id: orderIdInput,
        customer,
        phone,
        product,
        qty,
        amount,
        payment,
        delivery,
        date
      };
      state.notifications.unshift({
        title: 'Order modified',
        desc: `Updated details for ${orderIdInput}`,
        time: 'Just now',
        unread: true
      });
    }
  } else {
    // Generate new unique ID
    const latestNum = state.orders.reduce((max, o) => {
      const num = parseInt(o.id.split('-')[2]);
      return num > max ? num : max;
    }, 0);
    const newId = `ORD-2026-${String(latestNum + 1).padStart(3, '0')}`;

    state.orders.push({
      id: newId,
      customer,
      phone,
      product,
      qty,
      amount,
      payment,
      delivery,
      date
    });

    state.notifications.unshift({
      title: 'New order registered',
      desc: `${customer} placed order ${newId}`,
      time: 'Just now',
      unread: true
    });
  }

  saveState();
  closeOrderModal();
  updateAllViews();
}

// View details modal trigger
function viewOrder(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;

  const content = document.getElementById('order-details-content');
  content.innerHTML = `
    <div class="detail-row">
      <span class="detail-label">Order Reference:</span>
      <span class="detail-value text-main font-bold">${order.id}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Customer Name:</span>
      <span class="detail-value">${order.customer}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Contact Phone:</span>
      <span class="detail-value">${order.phone}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Product Ordered:</span>
      <span class="detail-value">${order.product}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Quantity:</span>
      <span class="detail-value font-bold">${order.qty} jars</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Total Amount:</span>
      <span class="detail-value text-main font-bold">₹${order.amount.toLocaleString('en-IN')}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Payment Status:</span>
      <span class="badge ${getBadgeStyle(order.payment)}">${order.payment}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Delivery Pipeline:</span>
      <span class="badge ${getBadgeStyle(order.delivery)}">${order.delivery}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">Registry Date:</span>
      <span class="detail-value">${order.date}</span>
    </div>
  `;

  document.getElementById('order-view-modal').classList.add('show');
}

// ---------------- EMPLOYEES SUBMIT ----------------
function handleEmployeeSubmit(e) {
  e.preventDefault();
  
  const name = document.getElementById('emp-name').value;
  const email = document.getElementById('emp-email').value;
  const phone = document.getElementById('emp-phone').value;
  const role = document.getElementById('emp-role').value;
  const status = document.getElementById('emp-status').value;
  const attendance = parseInt(document.getElementById('emp-attendance').value);

  // Split name to get initials
  const parts = name.split(' ');
  const avatar = parts.map(p => p[0]).join('').toUpperCase().slice(0, 2);

  state.employees.push({
    name,
    role,
    contact: phone,
    attendance,
    since: new Date().toISOString().split('T')[0],
    status,
    avatar
  });

  state.notifications.unshift({
    title: 'New employee added',
    desc: `${name} joined as ${role}`,
    time: 'Just now',
    unread: true
  });

  saveState();
  document.getElementById('employee-modal').classList.remove('show');
  updateAllViews();
}

// ---------------- ASSIGN DRIVER OPERATIONS ----------------
function openDriverModal() {
  const orderSelect = document.getElementById('driver-order-select');
  const employeeSelect = document.getElementById('driver-employee-select');
  
  orderSelect.innerHTML = '';
  employeeSelect.innerHTML = '';

  // Get orders that are New, Packing, or Ready
  const assignableOrders = state.orders.filter(o => 
    o.delivery === 'New' || o.delivery === 'Packing' || o.delivery === 'Ready'
  );

  if (assignableOrders.length === 0) {
    alert("No pending orders require driver assignment.");
    return;
  }

  assignableOrders.forEach(o => {
    orderSelect.innerHTML += `<option value="${o.id}">${o.id} - ${o.customer} (${o.product})</option>`;
  });

  // Get employees with Delivery role
  const deliveryTeam = state.employees.filter(e => e.role === 'Delivery' && e.status === 'active');
  if (deliveryTeam.length === 0) {
    // Allow assignment to anyone if delivery team is empty/inactive
    state.employees.forEach(e => {
      employeeSelect.innerHTML += `<option value="${e.name}">${e.name} (${e.role})</option>`;
    });
  } else {
    deliveryTeam.forEach(e => {
      employeeSelect.innerHTML += `<option value="${e.name}">${e.name}</option>`;
    });
  }

  document.getElementById('driver-modal').classList.add('show');
}

function handleDriverSubmit(e) {
  e.preventDefault();

  const orderId = document.getElementById('driver-order-select').value;
  const driverName = document.getElementById('driver-employee-select').value;

  const orderIndex = state.orders.findIndex(o => o.id === orderId);
  if (orderIndex > -1) {
    state.orders[orderIndex].delivery = 'Out for Delivery';
    
    state.notifications.unshift({
      title: 'Driver Assigned & Shipped',
      desc: `${driverName} is delivering order ${orderId} to ${state.orders[orderIndex].customer}`,
      time: 'Just now',
      unread: true
    });

    saveState();
    document.getElementById('driver-modal').classList.remove('show');
    updateAllViews();
    alert(`Order ${orderId} has been successfully assigned to ${driverName} and is now Out for Delivery!`);
  }
}

// ---------------- WHATSAPP MESSAGING & AI EXTRACTION ----------------

function selectChat(customerId) {
  state.activeChatCustomerId = customerId;
  const chatIndex = state.messages.findIndex(m => m.customerId === customerId);
  if (chatIndex > -1) {
    state.messages[chatIndex].unread = false;
  }
  saveState();
  updateStats();
  renderMessages();
}

function renderMessagesListOnly() {
  renderMessages();
}

function renderMessages() {
  const listContainer = document.getElementById('chat-list-container');
  if (!listContainer) return;

  // 1. Render Left Column (Chat List)
  listContainer.innerHTML = '';
  
  let filteredChats = state.messages;
  if (state.filters.chatSearch) {
    filteredChats = state.messages.filter(c => 
      c.customerId.toLowerCase().includes(state.filters.chatSearch) ||
      c.thread.some(msg => msg.text.toLowerCase().includes(state.filters.chatSearch))
    );
  }

  let activeChat = state.messages.find(m => m.customerId === state.activeChatCustomerId);
  if (!activeChat && state.messages.length > 0) {
    activeChat = state.messages[0];
    state.activeChatCustomerId = activeChat.customerId;
  }

  filteredChats.forEach(chat => {
    const isActive = chat.customerId === state.activeChatCustomerId;
    const lastMsg = chat.thread.length > 0 ? chat.thread[chat.thread.length - 1] : { text: '', time: '' };
    const initials = chat.customerId.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    
    listContainer.innerHTML += `
      <div class="chat-item ${isActive ? 'active' : ''}" onclick="selectChat('${chat.customerId}')">
        <div class="avatar-circle font-bold">${initials}</div>
        <div class="chat-item-details">
          <div class="chat-item-meta">
            <span class="chat-item-name">${chat.customerId}</span>
            <span class="chat-item-time">${chat.lastTime || lastMsg.time}</span>
          </div>
          <div class="chat-item-preview">
            ${lastMsg.sender === 'you' ? 'You: ' : ''}${lastMsg.text}
          </div>
        </div>
        ${chat.unread ? '<span class="unread-dot"></span>' : ''}
      </div>
    `;
  });

  // 2. Render Center Column (Active Chat Thread)
  const threadHeader = document.getElementById('chat-thread-header');
  const messagesContainer = document.getElementById('chat-messages-container');
  
  if (activeChat) {
    // Render Active Chat Header
    threadHeader.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px;">
        <div class="avatar-circle font-bold" style="width:40px; height:40px; font-size:0.95rem;">
          ${activeChat.customerId.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h3 style="margin:0; font-size:1rem; font-weight:700;">${activeChat.customerId}</h3>
          <span style="font-size:0.75rem; color: var(--forest-green); font-weight:600; display:flex; align-items:center; gap:4px;">
            <span style="width:6px; height:6px; background-color:var(--forest-green); border-radius:50%;"></span>
            Online • ${activeChat.phone}
          </span>
        </div>
      </div>
    `;

    // Render active chat thread bubbles
    messagesContainer.innerHTML = '';
    activeChat.thread.forEach(msg => {
      const isYou = msg.sender === 'you';
      const ticks = isYou ? `
        <span class="msg-ticks" style="color: #4fc3f7; margin-left: 4px;">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" style="display: inline-block; vertical-align: middle;">
            <path d="M0.293 11.293c-0.391 0.391-0.391 1.024 0 1.414l5 5c0.391 0.391 1.024 0.391 1.414 0l11.5-11.5c0.391-0.391 0.391-1.024 0-1.414s-1.024-0.391-1.414 0l-10.793 10.793-4.293-4.293c-0.391-0.391-1.024-0.391-1.414 0z"/>
            <path d="M6.293 11.293c-0.391 0.391-0.391 1.024 0 1.414l5 5c0.391 0.391 1.024 0.391 1.414 0l11.5-11.5c0.391-0.391 0.391-1.024 0-1.414s-1.024-0.391-1.414 0l-10.793 10.793-4.293-4.293c-0.391-0.391-1.024-0.391-1.414 0z" transform="translate(4, 0)"/>
          </svg>
        </span>
      ` : '';

      messagesContainer.innerHTML += `
        <div class="msg-bubble ${isYou ? 'msg-outgoing' : 'msg-incoming'}">
          <div>${msg.text}</div>
          <div class="msg-meta">
            <span>${msg.time}</span>
            ${ticks}
          </div>
        </div>
      `;
    });

    // Scroll to bottom
    setTimeout(() => {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 50);

    // Hide AI result if we switch chat
    if (state.extractedOrder && state.extractedOrder.customer !== activeChat.customerId) {
      state.extractedOrder = null;
      document.getElementById('ai-result').style.display = 'none';
    }
  } else {
    threadHeader.innerHTML = '<h3>No active chat</h3>';
    messagesContainer.innerHTML = '<div style="display:flex; justify-content:center; align-items:center; height:100%; color:var(--text-secondary);">Select a chat to begin.</div>';
  }
}

function sendMessage() {
  const input = document.getElementById('chat-message-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const activeChat = state.messages.find(m => m.customerId === state.activeChatCustomerId);
  if (activeChat) {
    const now = new Date();
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;
    const timeStr = `${hours}:${minutes} ${ampm}`;

    activeChat.thread.push({
      sender: 'you',
      text: text,
      time: timeStr
    });
    activeChat.lastTime = timeStr;
    
    saveState();
    input.value = '';
    renderMessages();
  }
}

function runAIExtraction() {
  const activeChat = state.messages.find(m => m.customerId === state.activeChatCustomerId);
  if (!activeChat) return;

  const btn = document.getElementById('ai-extract-btn');
  const loader = document.getElementById('ai-loader');
  const resultDiv = document.getElementById('ai-result');

  resultDiv.style.display = 'none';
  loader.style.display = 'flex';
  btn.disabled = true;

  setTimeout(() => {
    loader.style.display = 'none';
    btn.disabled = false;

    // Concat customer messages
    const customerMsgs = activeChat.thread
      .filter(m => m.sender === 'customer')
      .map(m => m.text)
      .join(' ');

    let address = 'Chennai, India';
    const addressMatch = customerMsgs.match(/(?:deliver to|ship to|send to|delivery address:|address is)\s+([^.,\n]+(?:,[^.,\n]+)*)/i);
    if (addressMatch) address = addressMatch[1].trim();

    let payMethod = 'COD';
    if (/UPI/i.test(customerMsgs)) payMethod = 'UPI';
    else if (/Card/i.test(customerMsgs)) payMethod = 'Card';
    else if (/Cash/i.test(customerMsgs)) payMethod = 'Cash';

    let extractedItems = [];
    if (activeChat.customerId === 'Priya Sharma') {
      extractedItems = [
        { product: 'Wild Forest Honey 500g', qty: 5, price: 450, amount: 2250 },
        { product: 'Manuka Honey 250g', qty: 2, price: 1200, amount: 2400 }
      ];
      address = '12 Ring Road, Chennai, Tamil Nadu - 600001';
      payMethod = 'UPI';
    } else if (activeChat.customerId === 'Venkat Raman') {
      extractedItems = [
        { product: 'Wild Forest Honey 1kg', qty: 2, price: 850, amount: 1700 },
        { product: 'Organic Acacia 1kg', qty: 1, price: 890, amount: 890 }
      ];
      address = '45 Green Avenue, Chennai';
      payMethod = 'UPI';
    } else if (activeChat.customerId === 'Anita Patel') {
      extractedItems = [
        { product: 'Organic Acacia 1kg', qty: 1, price: 890, amount: 890 }
      ];
      address = '77 Lotus Lane, Ahmedabad';
      payMethod = 'UPI';
    } else {
      // Dynamic fallback
      state.inventory.forEach(invItem => {
        const firstWord = invItem.product.split(' ')[0];
        const regexStr = `(\\d+)\\s*(?:jars?|bottles?|packs?)?\\s*(?:of)?\\s*` + firstWord;
        const match = customerMsgs.match(new RegExp(regexStr, 'i'));
        if (match) {
          const qty = parseInt(match[1]);
          extractedItems.push({
            product: invItem.product,
            qty: qty,
            price: invItem.price,
            amount: invItem.price * qty
          });
        }
      });
      
      if (extractedItems.length === 0) {
        extractedItems.push({
          product: 'Wild Forest Honey 500g',
          qty: 1,
          price: 450,
          amount: 450
        });
      }
    }

    const grandTotal = extractedItems.reduce((sum, item) => sum + item.amount, 0);

    state.extractedOrder = {
      customer: activeChat.customerId,
      phone: activeChat.phone,
      address: address,
      paymentMethod: payMethod,
      items: extractedItems,
      total: grandTotal
    };

    saveState();

    let itemsHtml = '';
    extractedItems.forEach(item => {
      itemsHtml += `
        <div class="ai-item-row">
          <span>${item.product} (x${item.qty})</span>
          <span class="font-semibold">₹${item.amount}</span>
        </div>
      `;
    });

    resultDiv.innerHTML = `
      <div class="ai-card">
        <div class="ai-card-title">Extracted Order Info</div>
        <div class="ai-details-list">
          <div class="ai-detail-item">
            <span class="lbl">Customer</span>
            <span class="val">${activeChat.customerId}</span>
          </div>
          <div class="ai-detail-item">
            <span class="lbl">Delivery Address</span>
            <span class="val" style="font-size:0.8rem; font-weight:500;">${address}</span>
          </div>
          <div class="ai-detail-item">
            <span class="lbl">Payment Method</span>
            <span class="val">${payMethod}</span>
          </div>
        </div>
        <div class="ai-items-list">
          ${itemsHtml}
        </div>
        <div class="ai-total-row">
          <span>Grand Total</span>
          <span>₹${grandTotal}</span>
        </div>
      </div>
      
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:5px;">
        <button class="btn btn-primary btn-full font-bold" id="ai-create-order-btn" onclick="handleCreateOrderFromAI()">
          Create Order from This
        </button>
        <button class="btn btn-secondary btn-full font-bold" id="ai-prefill-btn" onclick="handlePrefillOrderFromAI()">
          Open New Order Form
        </button>
      </div>
    `;

    resultDiv.style.display = 'flex';
  }, 1000);
}

function handleCreateOrderFromAI() {
  if (!state.extractedOrder) return;
  const ext = state.extractedOrder;
  
  const latestNum = state.orders.reduce((max, o) => {
    const num = parseInt(o.id.split('-')[2]);
    return num > max ? num : max;
  }, 0);
  const newId = `ORD-2026-${String(latestNum + 1).padStart(3, '0')}`;
  
  let productTitle = '';
  let totalQty = 0;
  
  if (ext.items.length === 1) {
    productTitle = ext.items[0].product;
    totalQty = ext.items[0].qty;
  } else {
    productTitle = ext.items.map(item => `${item.product} (x${item.qty})`).join(', ');
    totalQty = ext.items.reduce((sum, item) => sum + item.qty, 0);
  }
  
  const newOrder = {
    id: newId,
    customer: ext.customer,
    phone: ext.phone,
    product: productTitle,
    qty: totalQty,
    amount: ext.total,
    payment: 'Pending',
    delivery: 'New',
    date: new Date().toISOString().split('T')[0]
  };
  
  state.orders.push(newOrder);
  
  state.notifications.unshift({
    title: 'AI Order Registered',
    desc: `Successfully created ${newId} for ${ext.customer} from chat`,
    time: 'Just now',
    unread: true
  });
  
  const chatIndex = state.messages.findIndex(m => m.customerId === ext.customer);
  if (chatIndex > -1) {
    state.messages[chatIndex].unread = false;
  }
  
  state.extractedOrder = null;
  
  saveState();
  updateAllViews();
  
  alert(`Order ${newId} successfully created for ${ext.customer}!`);
  document.getElementById('ai-result').style.display = 'none';
}

function handlePrefillOrderFromAI() {
  if (!state.extractedOrder) return;
  const ext = state.extractedOrder;
  
  const firstItem = ext.items[0] || { product: 'Wild Forest Honey 500g', qty: 1 };
  
  const preFillData = {
    customer: ext.customer,
    phone: ext.phone,
    product: firstItem.product,
    qty: firstItem.qty,
    payment: 'Pending',
    delivery: 'New'
  };
  
  openOrderModal(null, preFillData);
}

// Bind to window for global inline event handlers
window.selectChat = selectChat;
window.handleCreateOrderFromAI = handleCreateOrderFromAI;
window.handlePrefillOrderFromAI = handlePrefillOrderFromAI;

function exportOrdersToCSV() {
  const orders = state.orders;
  if (!orders || orders.length === 0) {
    alert("No orders available to export.");
    return;
  }

  // CSV Headers
  const headers = ['Order ID', 'Customer', 'Phone', 'Product', 'Quantity', 'Amount', 'Payment Status', 'Delivery Status', 'Date'];
  
  // Map orders to CSV rows
  const rows = orders.map(o => [
    o.id,
    `"${o.customer.replace(/"/g, '""')}"`,
    `"${o.phone}"`,
    `"${o.product.replace(/"/g, '""')}"`,
    o.qty,
    o.amount,
    o.payment,
    o.delivery,
    o.date
  ]);

  // Combine CSV content
  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

  // Create Blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `honeybee_orders_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

window.exportOrdersToCSV = exportOrdersToCSV;

function exportReportToCSV() {
  const totalSales = state.orders
    .filter(o => o.payment !== 'Refund')
    .reduce((sum, o) => sum + o.amount, 0);

  const revenueJun = state.orders
    .filter(o => o.payment === 'Paid' && o.date.startsWith('2026-06'))
    .reduce((sum, o) => sum + o.amount, 0);

  const pendingCount = state.orders
    .filter(o => o.delivery !== 'Delivered' && o.payment !== 'Refund')
    .length;

  const deliveredCount = state.orders
    .filter(o => o.delivery === 'Delivered')
    .length;

  const lowStockCount = state.inventory
    .filter(i => i.stock <= 3)
    .length;

  const avgAttendance = Math.round(state.employees.reduce((sum, e) => sum + e.attendance, 0) / state.employees.length);

  // Generate Report Text
  let reportContent = `==================================================\n`;
  reportContent += `HONEYBEE ERP SYSTEM - PERFORMANCE REPORT\n`;
  reportContent += `Generated on: ${new Date().toISOString().split('T')[0]}\n`;
  reportContent += `==================================================\n\n`;
  
  reportContent += `1. KEY PERFORMANCE INDICATORS (KPIs)\n`;
  reportContent += `--------------------------------------------------\n`;
  reportContent += `Total Sales Value:   ₹${totalSales.toLocaleString('en-IN')}\n`;
  reportContent += `June Revenue:        ₹${revenueJun.toLocaleString('en-IN')}\n`;
  reportContent += `Pending Orders:      ${pendingCount}\n`;
  reportContent += `Delivered Orders:    ${deliveredCount}\n`;
  reportContent += `Low Stock Warning:   ${lowStockCount} items\n`;
  reportContent += `Avg. Attendance:     ${avgAttendance}%\n\n`;

  reportContent += `2. PRODUCT POPULARITY (VOLUMES)\n`;
  reportContent += `--------------------------------------------------\n`;
  const products = [
    { name: 'Wild Forest Honey', percentage: '35%' },
    { name: 'Organic Acacia', percentage: '25%' },
    { name: 'Manuka Honey', percentage: '20%' },
    { name: 'Raw Wildflower', percentage: '12%' },
    { name: 'Sidr Honey', percentage: '8%' }
  ];
  products.forEach(p => {
    reportContent += `${p.name.padEnd(25)} : ${p.percentage}\n`;
  });
  reportContent += `\n`;

  reportContent += `3. MONTHLY ORDERS VOLUME\n`;
  reportContent += `--------------------------------------------------\n`;
  const monthly = [
    { month: 'January', volume: 70 },
    { month: 'February', volume: 55 },
    { month: 'March', volume: 85 },
    { month: 'April', volume: 78 },
    { month: 'May', volume: 95 },
    { month: 'June', volume: 90 }
  ];
  monthly.forEach(m => {
    reportContent += `${m.month.padEnd(15)} : ${m.volume} orders\n`;
  });
  reportContent += `\n==================================================\n`;

  // Trigger download
  const blob = new Blob([reportContent], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `honeybee_performance_report_${new Date().toISOString().split('T')[0]}.txt`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

window.exportReportToCSV = exportReportToCSV;

function renderSettings() {
  if (document.getElementById('company-name')) {
    document.getElementById('company-name').value = state.profile.companyName || '';
    document.getElementById('company-email').value = state.profile.companyEmail || '';
    document.getElementById('company-phone').value = state.profile.companyPhone || '';
  }
}

function saveProfile(e) {
  if (e) e.preventDefault();
  state.profile.companyName = document.getElementById('company-name').value;
  state.profile.companyEmail = document.getElementById('company-email').value;
  state.profile.companyPhone = document.getElementById('company-phone').value;
  
  // Also sync the main employees list contact info for Kavya Reddy (admin profile)
  if (state.employees && Array.isArray(state.employees)) {
    const adminEmp = state.employees.find(emp => emp.name === 'Kavya Reddy');
    if (adminEmp) {
      adminEmp.contact = state.profile.companyPhone;
    }
  }

  saveState();
  updateAllViews();
  alert('Profile updated successfully!');
}

function previewInvoice(index) {
  const order = state.orders[index];
  if (!order) return;

  const invoiceId = `INV-2026-${String(index + 101).padStart(3, '0')}`;
  
  // Price math
  const itemPrice = Math.round(order.amount / order.qty);
  const subtotal = order.amount;
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;

  const printArea = document.getElementById('invoice-print-area');
  printArea.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:2px solid #E2E8F0; padding-bottom:20px; margin-bottom:20px;">
      <div>
        <h2 style="margin:0 0 5px 0; color:#F4B400; font-size:1.6rem; font-weight:800;">HoneyBee ERP</h2>
        <span style="font-size:0.85rem; color:#64748B;">Natural Organic Honey Suppliers</span>
      </div>
      <div style="text-align:right;">
        <h3 style="margin:0 0 5px 0; font-size:1.2rem; font-weight:700; color:#1E293B;">INVOICE</h3>
        <span style="font-size:0.9rem; font-weight:600; color:#64748B;">${invoiceId}</span>
      </div>
    </div>

    <div style="display:flex; justify-content:space-between; margin-bottom:30px; font-size:0.9rem;">
      <div>
        <strong style="color:#1E293B; display:block; margin-bottom:5px;">From:</strong>
        <span style="display:block; font-weight:600; color:#475569;">${state.profile.companyName}</span>
        <span style="display:block; color:#64748B;">Admin: Kavya Reddy</span>
        <span style="display:block; color:#64748B;">Phone: ${state.profile.companyPhone}</span>
        <span style="display:block; color:#64748B;">Email: ${state.profile.companyEmail}</span>
      </div>
      <div style="text-align:right;">
        <strong style="color:#1E293B; display:block; margin-bottom:5px;">Bill To:</strong>
        <span style="display:block; font-weight:600; color:#475569;">${order.customer}</span>
        <span style="display:block; color:#64748B;">Phone: ${order.phone}</span>
        <span style="display:block; color:#64748B;">Date: ${order.date}</span>
        <span style="display:block; color:#64748B;">Due Date: 2026-07-05</span>
      </div>
    </div>

    <table style="width:100%; border-collapse:collapse; margin-bottom:30px; font-size:0.9rem;">
      <thead>
        <tr style="background:#F8FAFC; border-bottom:1px solid #E2E8F0;">
          <th style="padding:12px; text-align:left; font-weight:700; color:#475569;">Product Description</th>
          <th style="padding:12px; text-align:center; font-weight:700; color:#475569;">Price</th>
          <th style="padding:12px; text-align:center; font-weight:700; color:#475569;">Qty</th>
          <th style="padding:12px; text-align:right; font-weight:700; color:#475569;">Total</th>
        </tr>
      </thead>
      <tbody>
        <tr style="border-bottom:1px solid #F1F5F9;">
          <td style="padding:12px; color:#1E293B; font-weight:600;">${order.product}</td>
          <td style="padding:12px; text-align:center; color:#475569;">₹${itemPrice.toLocaleString('en-IN')}</td>
          <td style="padding:12px; text-align:center; color:#475569;">${order.qty}</td>
          <td style="padding:12px; text-align:right; color:#1E293B; font-weight:600;">₹${subtotal.toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table>

    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
      <div style="font-size:0.85rem; color:#64748B;">
        <strong style="color:#475569; display:block; margin-bottom:5px;">Payment Details:</strong>
        <span>Status: <span style="font-weight:700; color:${order.payment === 'Paid' ? '#16A34A' : '#D97706'};">${order.payment}</span></span><br>
        <span>Method: UPI / Net Banking</span>
      </div>
      <div style="width:250px; font-size:0.9rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; color:#475569;">
          <span>Subtotal</span>
          <span>₹${subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom:6px; color:#475569;">
          <span>GST (18%)</span>
          <span>₹${gst.toLocaleString('en-IN')}</span>
        </div>
        <div style="display:flex; justify-content:space-between; border-top:2px solid #E2E8F0; padding-top:8px; font-weight:800; color:#1E293B; font-size:1.05rem;">
          <span>Grand Total</span>
          <span>₹${grandTotal.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>

    <div style="border-top:1px solid #E2E8F0; margin-top:40px; padding-top:15px; text-align:center; font-size:0.8rem; color:#94A3B8;">
      Thank you for purchasing natural, organic honey from HoneyBee! For any questions, please contact ${state.profile.companyEmail}.
    </div>
  `;

  // Attach dynamic button actions
  document.getElementById('invoice-print-btn').onclick = () => window.print();

  const cleanPhone = order.phone.replace(/\D/g, '');
  const waMessage = `Hi ${order.customer}, here is your HoneyBee invoice *${invoiceId}* of *₹${grandTotal.toLocaleString('en-IN')}* for ${order.qty}x ${order.product}. Thank you!`;
  document.getElementById('invoice-whatsapp-btn').onclick = () => {
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(waMessage)}`, '_blank');
  };

  document.getElementById('invoice-modal').classList.add('show');
}

function deleteInventoryItem(productName) {
  if (confirm(`Are you sure you want to delete "${productName}" from inventory?`)) {
    state.inventory = state.inventory.filter(item => item.product !== productName);
    saveState();
    updateAllViews();
  }
}

// Bind to window for global inline event handlers
window.renderSettings = renderSettings;
window.saveProfile = saveProfile;
window.previewInvoice = previewInvoice;
window.deleteInventoryItem = deleteInventoryItem;
