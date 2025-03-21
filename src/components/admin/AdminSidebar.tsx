
import { useState } from "react";
import { 
  LayoutDashboard, 
  User, 
  Package, 
  Tag, 
  ShoppingCart, 
  Settings
} from "lucide-react";

type AdminSidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

const AdminSidebar = ({ activeTab, setActiveTab }: AdminSidebarProps) => {
  return (
    <aside className="w-full md:w-64 bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-pickle-800 mb-6">Admin Panel</h2>
      <nav className="space-y-2">
        <button 
          onClick={() => setActiveTab("dashboard")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "dashboard" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </button>
        <button 
          onClick={() => setActiveTab("users")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "users" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <User size={18} />
          <span>Users</span>
        </button>
        <button 
          onClick={() => setActiveTab("products")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "products" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <Package size={18} />
          <span>Products</span>
        </button>
        <button 
          onClick={() => setActiveTab("categories")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "categories" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <Tag size={18} />
          <span>Categories</span>
        </button>
        <button 
          onClick={() => setActiveTab("orders")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "orders" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <ShoppingCart size={18} />
          <span>Orders</span>
        </button>
        <button 
          onClick={() => setActiveTab("settings")}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md transition-colors ${
            activeTab === "settings" 
              ? "bg-pickle-100 text-pickle-800" 
              : "hover:bg-cream-100 text-pickle-600"
          }`}
        >
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
