
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";

import AdminSidebar from "@/components/admin/AdminSidebar";
import Dashboard from "@/components/admin/dashboard/Dashboard";
import UsersManager from "@/components/admin/users/UsersManager";
import ProductsManager from "@/components/admin/products/ProductsManager";
import CategoriesManager from "@/components/admin/categories/CategoriesManager";
import OrdersManager from "@/components/admin/orders/OrdersManager";
import Header from "@/components/layout/Header";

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
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  payment_method: string;
  payment_id: string | null;
  order_total: number;
  status: string;
  created_at: string;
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

  useEffect(() => {
    console.log("Admin component user:", user);
    console.log("Admin component isAdmin:", isAdmin);
  }, [user, isAdmin]);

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
      
      // Map data to include email
      const mappedData = data.map(user => ({
        ...user,
        email: `${user.username}@example.com` // Placeholder email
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
      
      // This fetch will work once we've implemented the database updates
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        console.error("Error fetching orders:", error);
        // If there's an error (likely because the table doesn't exist yet), set empty array
        setOrders([]);
      } else {
        setOrders(data || []);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast({
        title: "Error",
        description: "Failed to load orders",
        variant: "destructive",
      });
      setOrders([]);
    } finally {
      setLoading(prev => ({ ...prev, orders: false }));
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-12 w-12 animate-spin text-pickle-500" />
        </main>
      </div>
    );
  }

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
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow py-10 pt-24">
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
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
