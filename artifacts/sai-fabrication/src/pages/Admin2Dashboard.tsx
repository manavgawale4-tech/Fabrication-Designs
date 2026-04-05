import { useState } from "react";
import { Link } from "wouter";
import {
  LayoutDashboard, Package, ShoppingBag, Users, LogOut, Bell, Search, MoreVertical, CheckCircle, Clock, XCircle
} from "lucide-react";
import { products } from "@/data/products";

const recentOrders = [
  { id: "ORD-001", customer: "Ramesh Kumar", product: "Classic Wrought Iron Gate", amount: "₹24,500", status: "Delivered", date: "2 Apr 2026", phone: "+91 98765 43210" },
  { id: "ORD-002", customer: "Priya Sharma", product: "Window Security Grill × 3", amount: "₹9,600", status: "In Progress", date: "3 Apr 2026", phone: "+91 87654 32109" },
  { id: "ORD-003", customer: "Suresh Reddy", product: "MS Staircase Railing", amount: "₹8,500", status: "Pending", date: "4 Apr 2026", phone: "+91 76543 21098" },
  { id: "ORD-004", customer: "Anita Naidu", product: "Balcony Railing Set", amount: "₹15,500", status: "Delivered", date: "4 Apr 2026", phone: "+91 65432 10987" },
  { id: "ORD-005", customer: "Venkat Rao", product: "Modern Sliding Steel Gate", amount: "₹38,000", status: "In Progress", date: "5 Apr 2026", phone: "+91 54321 09876" },
  { id: "ORD-006", customer: "Kavitha Devi", product: "Compound Boundary Grill × 5", amount: "₹29,000", status: "Pending", date: "5 Apr 2026", phone: "+91 43210 98765" },
];

type OrderStatus = "Pending" | "In Progress" | "Delivered" | "Cancelled";

const statusColors: Record<string, string> = {
  "Delivered": "bg-green-100 text-green-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "Cancelled": "bg-red-100 text-red-700",
};

type Section = "overview" | "orders" | "customers" | "products";

export default function Admin2Dashboard() {
  const [section, setSection] = useState<Section>("overview");
  const [orders, setOrders] = useState(recentOrders.map(o => ({ ...o })));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const updateStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Dashboard Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "orders", label: "Manage Orders", icon: <ShoppingBag className="w-4 h-4" /> },
    { id: "customers", label: "Customers", icon: <Users className="w-4 h-4" /> },
    { id: "products", label: "View Products", icon: <Package className="w-4 h-4" /> },
  ];

  const pendingCount = orders.filter(o => o.status === "Pending").length;
  const inProgressCount = orders.filter(o => o.status === "In Progress").length;
  const deliveredCount = orders.filter(o => o.status === "Delivered").length;

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col
        transform transition-transform duration-200
        lg:relative lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">S</div>
            <div>
              <p className="text-sm font-bold text-white">Sai Fabrication</p>
              <p className="text-xs text-blue-400">Admin 2 Dashboard</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                section === item.id
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-800"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-800">
          <Link
            href="/login"
            className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Link>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center gap-4 sticky top-0 z-30">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-500">
            <LayoutDashboard className="w-5 h-5" />
          </button>

          <div className="flex-1 max-w-xs hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button className="relative p-2 text-gray-500 hover:text-gray-700">
              <Bell className="w-5 h-5" />
              {pendingCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-yellow-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {pendingCount}
                </span>
              )}
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">B</div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-gray-900">Admin 2</p>
                <p className="text-xs text-gray-400">Operations</p>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {/* Overview */}
          {section === "overview" && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center mb-3">
                    <Clock className="w-5 h-5 text-yellow-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
                  <p className="text-sm text-gray-500 mt-0.5">Pending Orders</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                    <ShoppingBag className="w-5 h-5 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{inProgressCount}</p>
                  <p className="text-sm text-gray-500 mt-0.5">In Progress</p>
                </div>
                <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900">{deliveredCount}</p>
                  <p className="text-sm text-gray-500 mt-0.5">Delivered</p>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-semibold text-gray-900">Pending Actions</h2>
                  <span className="text-xs bg-yellow-100 text-yellow-700 font-medium px-2.5 py-1 rounded-full">
                    {pendingCount} pending
                  </span>
                </div>
                <div className="divide-y divide-gray-100">
                  {orders.filter(o => o.status === "Pending").map(order => (
                    <div key={order.id} className="p-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">{order.id} — {order.customer}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{order.product} · {order.amount}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateStatus(order.id, "In Progress")}
                          className="text-xs font-medium text-white bg-blue-500 hover:bg-blue-600 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Start Work
                        </button>
                        <button
                          onClick={() => updateStatus(order.id, "Cancelled")}
                          className="text-xs font-medium text-red-600 hover:text-red-700 px-3 py-1.5 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ))}
                  {pendingCount === 0 && (
                    <div className="p-8 text-center text-gray-400 text-sm">
                      No pending orders. All caught up!
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {section === "orders" && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-6">Manage Orders</h1>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        {["Order ID", "Customer", "Phone", "Product", "Amount", "Status", "Update Status"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {orders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-5 py-3.5 text-sm font-medium text-blue-600">{order.id}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-900">{order.customer}</td>
                          <td className="px-5 py-3.5 text-xs text-gray-500">{order.phone}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-600 max-w-[140px] truncate">{order.product}</td>
                          <td className="px-5 py-3.5 text-sm font-semibold">{order.amount}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5">
                            <select
                              value={order.status}
                              onChange={e => updateStatus(order.id, e.target.value as OrderStatus)}
                              className="text-xs border border-gray-200 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                            >
                              <option>Pending</option>
                              <option>In Progress</option>
                              <option>Delivered</option>
                              <option>Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Customers */}
          {section === "customers" && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-6">Customers</h1>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        {["Customer", "Phone", "Location", "Total Orders", "Status"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        { name: "Ramesh Kumar", phone: "+91 98765 43210", loc: "Hyderabad", orders: 3, status: "Active" },
                        { name: "Priya Sharma", phone: "+91 87654 32109", loc: "Secunderabad", orders: 2, status: "Active" },
                        { name: "Suresh Reddy", phone: "+91 76543 21098", loc: "LB Nagar", orders: 1, status: "Active" },
                        { name: "Anita Naidu", phone: "+91 65432 10987", loc: "Kukatpally", orders: 4, status: "VIP" },
                        { name: "Venkat Rao", phone: "+91 54321 09876", loc: "Ameerpet", orders: 1, status: "New" },
                        { name: "Kavitha Devi", phone: "+91 43210 98765", loc: "Dilsukhnagar", orders: 1, status: "New" },
                      ].map(c => (
                        <tr key={c.name} className="hover:bg-gray-50">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold text-sm flex-shrink-0">
                                {c.name[0]}
                              </div>
                              <p className="text-sm font-medium text-gray-900">{c.name}</p>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-sm text-gray-500">{c.phone}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-500">{c.loc}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-900">{c.orders}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
                              c.status === "Active" ? "bg-green-100 text-green-700" :
                              c.status === "VIP" ? "bg-purple-100 text-purple-700" :
                              "bg-blue-100 text-blue-700"
                            }`}>
                              {c.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products (view-only) */}
          {section === "products" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-900">Product List</h1>
                <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">View only — contact Admin 1 to edit</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(product => (
                  <div key={product.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                        {product.category}
                      </span>
                      <h3 className="text-sm font-semibold text-gray-900 mt-2 mb-1">{product.name}</h3>
                      <p className="text-base font-bold text-gray-900">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
