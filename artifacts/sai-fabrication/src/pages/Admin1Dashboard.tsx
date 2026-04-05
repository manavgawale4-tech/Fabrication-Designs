import { useState } from "react";
import { Link } from "wouter";
import {
  LayoutDashboard, Package, ShoppingBag, Users, LogOut, Bell, Search, Plus, Edit, Trash2,
  TrendingUp, DollarSign, BarChart3, ChevronRight, MoreVertical, X
} from "lucide-react";
import { products } from "@/data/products";

const stats = [
  { label: "Total Sales", value: "₹12,45,000", change: "+18%", icon: <DollarSign className="w-5 h-5" />, color: "bg-green-100 text-green-600" },
  { label: "Total Orders", value: "247", change: "+12%", icon: <ShoppingBag className="w-5 h-5" />, color: "bg-blue-100 text-blue-600" },
  { label: "Total Customers", value: "189", change: "+8%", icon: <Users className="w-5 h-5" />, color: "bg-purple-100 text-purple-600" },
  { label: "Active Products", value: "12", change: "+2", icon: <Package className="w-5 h-5" />, color: "bg-orange-100 text-orange-600" },
];

const recentOrders = [
  { id: "ORD-001", customer: "Ramesh Kumar", product: "Classic Wrought Iron Gate", amount: "₹24,500", status: "Delivered", date: "2 Apr 2026" },
  { id: "ORD-002", customer: "Priya Sharma", product: "Window Security Grill × 3", amount: "₹9,600", status: "In Progress", date: "3 Apr 2026" },
  { id: "ORD-003", customer: "Suresh Reddy", product: "MS Staircase Railing", amount: "₹8,500", status: "Pending", date: "4 Apr 2026" },
  { id: "ORD-004", customer: "Anita Naidu", product: "Balcony Railing Set", amount: "₹15,500", status: "Delivered", date: "4 Apr 2026" },
  { id: "ORD-005", customer: "Venkat Rao", product: "Modern Sliding Steel Gate", amount: "₹38,000", status: "In Progress", date: "5 Apr 2026" },
];

const statusColors: Record<string, string> = {
  "Delivered": "bg-green-100 text-green-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Pending": "bg-yellow-100 text-yellow-700",
  "Cancelled": "bg-red-100 text-red-700",
};

type Section = "overview" | "products" | "orders" | "customers";

export default function Admin1Dashboard() {
  const [section, setSection] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productList, setProductList] = useState(products.map(p => ({ ...p })));
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", category: "Gates", price: "", description: "" });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

  const navItems: { id: Section; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: "Dashboard Overview", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "products", label: "Manage Products", icon: <Package className="w-4 h-4" /> },
    { id: "orders", label: "Orders", icon: <ShoppingBag className="w-4 h-4" /> },
    { id: "customers", label: "Customers", icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col
        transform transition-transform duration-200
        lg:relative lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        {/* Logo */}
        <div className="p-5 border-b border-gray-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">S</div>
            <div>
              <p className="text-sm font-bold text-white">Sai Fabrication</p>
              <p className="text-xs text-orange-400">Admin 1 Dashboard</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => { setSection(item.id); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                section === item.id
                  ? "bg-orange-500 text-white"
                  : "text-gray-400 hover:text-white hover:bg-gray-800"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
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

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="bg-white border-b border-gray-200 px-4 sm:px-6 h-16 flex items-center gap-4 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 text-gray-500 hover:text-gray-700"
          >
            <LayoutDashboard className="w-5 h-5" />
          </button>

          <div className="flex-1 max-w-xs hidden sm:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="search"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <button className="relative p-2 text-gray-500 hover:text-gray-700">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-200">
              <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center text-white text-sm font-bold">A</div>
              <div className="hidden sm:block">
                <p className="text-xs font-semibold text-gray-900">Admin 1</p>
                <p className="text-xs text-gray-400">Super Admin</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 sm:p-6">
          {/* Overview */}
          {section === "overview" && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-6">Dashboard Overview</h1>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map(stat => (
                  <div key={stat.label} className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${stat.color}`}>
                      {stat.icon}
                    </div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                    <p className="text-xs text-green-600 font-medium mt-1">{stat.change} this month</p>
                  </div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between p-5 border-b border-gray-100">
                  <h2 className="font-semibold text-gray-900">Recent Orders</h2>
                  <button
                    onClick={() => setSection("orders")}
                    className="text-xs text-orange-600 hover:text-orange-700 font-medium flex items-center gap-1"
                  >
                    View all <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50">
                        {["Order ID", "Customer", "Product", "Amount", "Status", "Date"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {recentOrders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-3.5 text-sm font-medium text-orange-600">{order.id}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-900">{order.customer}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-600 max-w-[180px] truncate">{order.product}</td>
                          <td className="px-5 py-3.5 text-sm font-semibold text-gray-900">{order.amount}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-gray-400">{order.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          {section === "products" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-xl font-bold text-gray-900">Manage Products</h1>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm px-4 py-2 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Product
                </button>
              </div>

              {showAddForm && (
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900">Add New Product</h3>
                    <button onClick={() => setShowAddForm(false)}><X className="w-4 h-4 text-gray-400 hover:text-gray-600" /></button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Product Name"
                      value={newProduct.name}
                      onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                      className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <select
                      value={newProduct.category}
                      onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                      className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      <option>Gates</option>
                      <option>Grills</option>
                      <option>Railings</option>
                      <option>Custom Work</option>
                    </select>
                    <input
                      type="number"
                      placeholder="Price (₹)"
                      value={newProduct.price}
                      onChange={e => setNewProduct(p => ({ ...p, price: e.target.value }))}
                      className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                    <textarea
                      placeholder="Description"
                      value={newProduct.description}
                      onChange={e => setNewProduct(p => ({ ...p, description: e.target.value }))}
                      rows={1}
                      className="px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    />
                  </div>
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={() => {
                        if (newProduct.name && newProduct.price) {
                          setProductList(p => [...p, {
                            id: Date.now(), name: newProduct.name, category: newProduct.category as any,
                            price: Number(newProduct.price), description: newProduct.description,
                            image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
                            features: [], material: "MS", finish: "Painted"
                          }]);
                          setShowAddForm(false);
                          setNewProduct({ name: "", category: "Gates", price: "", description: "" });
                        }
                      }}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm px-5 py-2 rounded-lg transition-colors"
                    >
                      Add Product
                    </button>
                    <button
                      onClick={() => setShowAddForm(false)}
                      className="text-gray-600 hover:text-gray-800 font-medium text-sm px-5 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        {["Product", "Category", "Price", "Actions"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {productList.map(product => (
                        <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-3">
                              <img src={product.image} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                              <p className="text-sm font-medium text-gray-900">{product.name}</p>
                            </div>
                          </td>
                          <td className="px-5 py-3">
                            <span className="text-xs font-medium bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-5 py-3 text-sm font-semibold text-gray-900">{formatPrice(product.price)}</td>
                          <td className="px-5 py-3">
                            <div className="flex items-center gap-2">
                              <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Edit">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setProductList(p => p.filter(x => x.id !== product.id))}
                                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {section === "orders" && (
            <div>
              <h1 className="text-xl font-bold text-gray-900 mb-6">Orders</h1>
              <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        {["Order ID", "Customer", "Product", "Amount", "Status", "Date", "Actions"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {recentOrders.map(order => (
                        <tr key={order.id} className="hover:bg-gray-50">
                          <td className="px-5 py-3.5 text-sm font-medium text-orange-600">{order.id}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-900">{order.customer}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-600 max-w-[160px] truncate">{order.product}</td>
                          <td className="px-5 py-3.5 text-sm font-semibold">{order.amount}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-gray-400">{order.date}</td>
                          <td className="px-5 py-3.5">
                            <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100">
                              <MoreVertical className="w-4 h-4" />
                            </button>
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
                        {["Customer", "Location", "Orders", "Total Spent", "Status"].map(h => (
                          <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wide px-5 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {[
                        { name: "Ramesh Kumar", loc: "Hyderabad", orders: 3, spent: "₹72,500", status: "Active" },
                        { name: "Priya Sharma", loc: "Secunderabad", orders: 2, spent: "₹19,200", status: "Active" },
                        { name: "Suresh Reddy", loc: "LB Nagar", orders: 1, spent: "₹8,500", status: "Active" },
                        { name: "Anita Naidu", loc: "Kukatpally", orders: 4, spent: "₹62,000", status: "Active" },
                        { name: "Venkat Rao", loc: "Ameerpet", orders: 1, spent: "₹38,000", status: "New" },
                      ].map(c => (
                        <tr key={c.name} className="hover:bg-gray-50">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center text-orange-700 font-bold text-sm flex-shrink-0">
                                {c.name[0]}
                              </div>
                              <p className="text-sm font-medium text-gray-900">{c.name}</p>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-sm text-gray-500">{c.loc}</td>
                          <td className="px-5 py-3.5 text-sm text-gray-900">{c.orders}</td>
                          <td className="px-5 py-3.5 text-sm font-semibold text-gray-900">{c.spent}</td>
                          <td className="px-5 py-3.5">
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${c.status === "Active" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"}`}>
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
        </main>
      </div>
    </div>
  );
}
