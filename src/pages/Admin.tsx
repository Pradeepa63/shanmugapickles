
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { Loader2, User as UserIcon, Shield, Tag, Package } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type UserData = {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
};

type ProductData = {
  id: string;
  name: string;
  price: number;
  category: string;
  created_at: string;
};

type CategoryData = {
  id: string;
  name: string;
  created_at: string;
};

const Admin = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [products, setProducts] = useState<ProductData[]>([]);
  const [categories, setCategories] = useState<CategoryData[]>([]);
  const [loading, setLoading] = useState({
    users: true,
    products: true,
    categories: true
  });
  const { isAdmin } = useUser();
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(prev => ({ ...prev, users: true }));
      
      // Get all profiles with their roles
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select(`
          id,
          username
        `);
        
      if (profilesError) throw profilesError;
      
      // Get roles separately
      const { data: rolesData, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');
        
      if (rolesError) throw rolesError;
      
      // Get emails from auth.users (we need to fetch this separately through the auth API)
      const { data: authData, error: authError } = await supabase.auth.admin.listUsers();
      
      if (authError) throw authError;
      
      // Combine the data
      const combinedData = profilesData.map(profile => {
        const authUser = authData.users.find(u => u.id === profile.id);
        const userRole = rolesData.find(r => r.user_id === profile.id);
        
        return {
          id: profile.id,
          username: profile.username,
          email: authUser?.email || 'Unknown',
          role: userRole?.role || 'user'
        };
      });
      
      setUsers(combinedData);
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
      
      // For now, we'll just use mock data since we haven't created the products table yet
      // This will be replaced with actual database queries once we set up the products table
      setTimeout(() => {
        setProducts([
          { 
            id: "1", 
            name: "Classic Dill Pickle", 
            price: 8.99, 
            category: "dill", 
            created_at: new Date().toISOString() 
          },
          { 
            id: "2", 
            name: "Spicy Habanero Pickle", 
            price: 9.99, 
            category: "spicy", 
            created_at: new Date().toISOString() 
          },
          { 
            id: "3", 
            name: "Sweet Bread & Butter Pickle", 
            price: 8.99, 
            category: "sweet", 
            created_at: new Date().toISOString() 
          }
        ]);
        setLoading(prev => ({ ...prev, products: false }));
      }, 500);
    } catch (error) {
      console.error("Error fetching products:", error);
      toast({
        title: "Error",
        description: "Failed to load products",
        variant: "destructive",
      });
      setLoading(prev => ({ ...prev, products: false }));
    }
  };

  const fetchCategories = async () => {
    try {
      setLoading(prev => ({ ...prev, categories: true }));
      
      // For now, we'll just use mock data since we haven't created the categories table yet
      setTimeout(() => {
        setCategories([
          { id: "1", name: "dill", created_at: new Date().toISOString() },
          { id: "2", name: "spicy", created_at: new Date().toISOString() },
          { id: "3", name: "sweet", created_at: new Date().toISOString() }
        ]);
        setLoading(prev => ({ ...prev, categories: false }));
      }, 500);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast({
        title: "Error",
        description: "Failed to load categories",
        variant: "destructive",
      });
      setLoading(prev => ({ ...prev, categories: false }));
    }
  };

  const toggleUserRole = async (userId: string, currentRole: 'user' | 'admin') => {
    try {
      const newRole = currentRole === 'admin' ? 'user' : 'admin';
      
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);
        
      if (error) throw error;
      
      setUsers(users.map(user => 
        user.id === userId ? { ...user, role: newRole } : user
      ));
      
      toast({
        title: "Role updated",
        description: `User is now a ${newRole}`,
      });
    } catch (error) {
      console.error("Error updating user role:", error);
      toast({
        title: "Error",
        description: "Failed to update user role",
        variant: "destructive",
      });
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
      
      <main className="flex-grow py-20">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-8">Admin Dashboard</h1>
          
          <Tabs defaultValue="users" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="users" className="flex items-center gap-2">
                <UserIcon size={16} />
                Users
              </TabsTrigger>
              <TabsTrigger value="products" className="flex items-center gap-2">
                <Package size={16} />
                Products
              </TabsTrigger>
              <TabsTrigger value="categories" className="flex items-center gap-2">
                <Tag size={16} />
                Categories
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="users" className="bg-white rounded-lg shadow-md p-6">
              <h2 className="heading-sm text-pickle-700 mb-6">Manage Users</h2>
              
              {loading.users ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Username</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell>
                            <div className="flex items-center">
                              <UserIcon className="h-4 w-4 mr-2 text-pickle-400" />
                              {user.username}
                            </div>
                          </TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <span className={`px-2 py-1 rounded text-xs font-medium ${
                              user.role === 'admin' 
                                ? 'bg-accent text-pickle-900' 
                                : 'bg-cream-200 text-pickle-700'
                            }`}>
                              {user.role}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <button
                              onClick={() => toggleUserRole(user.id, user.role)}
                              className="text-pickle-600 hover:text-pickle-800 font-medium text-sm"
                            >
                              {user.role === 'admin' ? 'Make User' : 'Make Admin'}
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="products" className="bg-white rounded-lg shadow-md p-6">
              <h2 className="heading-sm text-pickle-700 mb-6">Manage Products</h2>
              
              {loading.products ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell>
                            <div className="flex items-center">
                              <Package className="h-4 w-4 mr-2 text-pickle-400" />
                              {product.name}
                            </div>
                          </TableCell>
                          <TableCell>${product.price.toFixed(2)}</TableCell>
                          <TableCell>
                            <span className="px-2 py-1 rounded text-xs font-medium bg-cream-200 text-pickle-700">
                              {product.category}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <button
                              className="text-pickle-600 hover:text-pickle-800 font-medium text-sm mr-2"
                            >
                              Edit
                            </button>
                            <button
                              className="text-red-600 hover:text-red-800 font-medium text-sm"
                            >
                              Delete
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="categories" className="bg-white rounded-lg shadow-md p-6">
              <h2 className="heading-sm text-pickle-700 mb-6">Manage Categories</h2>
              
              {loading.categories ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Created At</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categories.map((category) => (
                        <TableRow key={category.id}>
                          <TableCell>
                            <div className="flex items-center">
                              <Tag className="h-4 w-4 mr-2 text-pickle-400" />
                              {category.name}
                            </div>
                          </TableCell>
                          <TableCell>{new Date(category.created_at).toLocaleDateString()}</TableCell>
                          <TableCell className="text-right">
                            <button
                              className="text-pickle-600 hover:text-pickle-800 font-medium text-sm mr-2"
                            >
                              Edit
                            </button>
                            <button
                              className="text-red-600 hover:text-red-800 font-medium text-sm"
                            >
                              Delete
                            </button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Admin;
