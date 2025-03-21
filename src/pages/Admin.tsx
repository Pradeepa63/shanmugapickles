
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import AdminSidebar from "@/components/admin/AdminSidebar";
import Dashboard from "@/components/admin/dashboard/Dashboard";
import UsersManager from "@/components/admin/users/UsersManager";
import ProductsManager from "@/components/admin/products/ProductsManager";
import CategoriesManager from "@/components/admin/categories/CategoriesManager";
import OrdersManager from "@/components/admin/orders/OrdersManager";
import SettingsManager from "@/components/admin/settings/SettingsManager";

type UserData = {
  id: string;
  username: string;
  email: string;
  is_admin: boolean;
};

type ProductData = {
  id: string;
  name: string;
  amount: number;
  quantity: number;
  description: string;
  category_id: string;
  created_at: string;
};

type CategoryData = {
  id: string;
  name: string;
  description: string;
  created_at: string;
};

type OrderData = {
  id: string;
  customer: string;
  date: string;
  status: string;
  total: number;
};

const Admin = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [loading, setLoading] = useState({
    users: false,
    products: false,
    categories: false,
    orders: false
  });
  const { isAdmin, user } = useUser();
  const { toast } = useToast();

  // Log user and admin status to debug
  useEffect(() => {
    console.log("Admin page - User:", user);
    console.log("Admin page - Is admin:", isAdmin);
  }, [user, isAdmin]);

  // Fix: Load data when component mounts
  useEffect(() => {
    if (!user) return;
    
    const loadData = async () => {
      if (activeTab === "users" || activeTab === "dashboard") {
        await fetchUsers();
      }
      if (activeTab === "products" || activeTab === "dashboard") {
        await fetchProducts();
      }
      if (activeTab === "categories" || activeTab === "dashboard") {
        await fetchCategories();
      }
      if (activeTab === "orders" || activeTab === "dashboard") {
        await fetchOrders();
      }
    };
    
    loadData();
  }, [activeTab, user]);

  const fetchUsers = async () => {
    try {
      setLoading(prev => ({ ...prev, users: true }));
      
      const { data, error } = await supabase
        .from('profiles')
        .select('id, username, is_admin');
        
      if (error) throw error;
      
      // Map the data to include email (mocked in this case)
      const mappedData = data.map(user => ({
        ...user,
        email: `${user.username}@example.com` // Mocked email
      }));
      
      setUsers(mappedData);
    } catch (error) {
      console.error("Error fetching users:", error);
      toast({
        title: "Error",
        description: "Failed to load users",
        variant: "destructive",
      });
    } finally {
      setLoading(prev => ({ ...prev, users: false }));
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(prev => ({ ...prev, products: true }));
      
      const { data, error } = await supabase
        .from('pickles')
        .select('*');
        
      if (error) throw error;
      
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast({
        title: "Error",
        description: "Failed to load products",
        variant: "destructive",
      });
    } finally {
      setLoading(prev => ({ ...prev, products: false }));
    }
  };

  const fetchCategories = async () => {
    try {
      setLoading(prev => ({ ...prev, categories: true }));
      
      const { data, error } = await supabase
        .from('categories')
        .select('*');
        
      if (error) throw error;
      
      setCategories(data || []);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast({
        title: "Error",
        description: "Failed to load categories",
        variant: "destructive",
      });
    } finally {
      setLoading(prev => ({ ...prev, categories: false }));
    }
  };

  const fetchOrders = async () => {
    try {
      setLoading(prev => ({ ...prev, orders: true }));
      
      // Mocked orders data since we don't have a real orders table yet
      setTimeout(() => {
        setOrders([
          { 
            id: "ORD-1001", 
            customer: "John Doe", 
            date: new Date().toISOString(), 
            status: "Delivered", 
            total: 27.97
          },
          { 
            id: "ORD-1002", 
            customer: "Jane Smith", 
            date: new Date().toISOString(), 
            status: "Processing", 
            total: 18.98
          },
          { 
            id: "ORD-1003", 
            customer: "Robert Johnson", 
            date: new Date().toISOString(), 
            status: "Shipped", 
            total: 35.95
          }
        ]);
        setLoading(prev => ({ ...prev, orders: false }));
      }, 500);
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast({
        title: "Error",
        description: "Failed to load orders",
        variant: "destructive",
      });
      setLoading(prev => ({ ...prev, orders: false }));
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="heading-lg text-pickle-800 mb-4">Access Denied</h1>
            <p className="text-pickle-600">You do not have permission to view this page.</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-8">
            <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className="flex-1 bg-white rounded-lg shadow-md p-6">
              {activeTab === "dashboard" && (
                <Dashboard 
                  users={users} 
                  products={products} 
                  categories={categories} 
                  orders={orders}
                  loading={loading}
                />
              )}
              
              {activeTab === "users" && (
                <UsersManager 
                  users={users} 
                  loading={loading.users}
                  fetchUsers={fetchUsers}
                />
              )}
              
              {activeTab === "products" && (
                <ProductsManager 
                  products={products} 
                  categories={categories}
                  loading={loading.products}
                  fetchProducts={fetchProducts}
                />
              )}
              
              {activeTab === "categories" && (
                <CategoriesManager 
                  categories={categories} 
                  loading={loading.categories}
                  fetchCategories={fetchCategories}
                />
              )}
              
              {activeTab === "orders" && (
                <OrdersManager 
                  orders={orders} 
                  loading={loading.orders}
                />
              )}
              
              {activeTab === "settings" && (
                <SettingsManager />
              )}
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Admin;
