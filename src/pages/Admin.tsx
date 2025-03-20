
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useUser } from "@/context/UserContext";
import { useToast } from "@/hooks/use-toast";
import { 
  Loader2, 
  User as UserIcon, 
  Package, 
  Tag, 
  LayoutDashboard,
  ShoppingCart,
  Settings,
  BarChart3,
  Plus,
  Edit,
  Trash
} from "lucide-react";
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
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type UserData = {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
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
    users: true,
    products: true,
    categories: true,
    orders: true
  });
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<ProductData | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isEditingCategory, setIsEditingCategory] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<CategoryData | null>(null);
  const { isAdmin } = useUser();
  const { toast } = useToast();

  const productForm = useForm({
    defaultValues: {
      name: '',
      amount: 0,
      quantity: 0,
      description: '',
      category_id: ''
    }
  });

  const categoryForm = useForm({
    defaultValues: {
      name: '',
      description: ''
    }
  });

  useEffect(() => {
    if (activeTab === "users" || activeTab === "dashboard") {
      fetchUsers();
    }
    if (activeTab === "products" || activeTab === "dashboard") {
      fetchProducts();
    }
    if (activeTab === "categories" || activeTab === "dashboard") {
      fetchCategories();
    }
    if (activeTab === "orders" || activeTab === "dashboard") {
      fetchOrders();
    }
  }, [activeTab]);

  useEffect(() => {
    if (isEditingProduct && currentProduct) {
      productForm.reset({
        name: currentProduct.name,
        amount: currentProduct.amount,
        quantity: currentProduct.quantity,
        description: currentProduct.description || '',
        category_id: currentProduct.category_id || ''
      });
    }
  }, [isEditingProduct, currentProduct]);

  useEffect(() => {
    if (isEditingCategory && currentCategory) {
      categoryForm.reset({
        name: currentCategory.name,
        description: currentCategory.description || ''
      });
    }
  }, [isEditingCategory, currentCategory]);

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
      
      // Combine the data
      const combinedData = profilesData ? profilesData.map(profile => {
        const userRole = rolesData ? rolesData.find(r => r.user_id === profile.id) : null;
        
        return {
          id: profile.id,
          username: profile.username,
          email: `${profile.username}@example.com`, // Mock email since we can't access it directly
          role: userRole?.role || 'user'
        };
      }) : [];
      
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
      
      // Mock order data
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

  const handleAddProduct = async (data) => {
    try {
      const { error } = await supabase
        .from('pickles')
        .insert([data]);
        
      if (error) throw error;
      
      toast({
        title: "Product added",
        description: "The product has been added successfully",
      });
      
      setIsAddingProduct(false);
      productForm.reset();
      fetchProducts();
    } catch (error) {
      console.error("Error adding product:", error);
      toast({
        title: "Error",
        description: "Failed to add product",
        variant: "destructive",
      });
    }
  };

  const handleEditProduct = async (data) => {
    try {
      if (!currentProduct) return;
      
      const { error } = await supabase
        .from('pickles')
        .update(data)
        .eq('id', currentProduct.id);
        
      if (error) throw error;
      
      toast({
        title: "Product updated",
        description: "The product has been updated successfully",
      });
      
      setIsEditingProduct(false);
      setCurrentProduct(null);
      productForm.reset();
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
      toast({
        title: "Error",
        description: "Failed to update product",
        variant: "destructive",
      });
    }
  };

  const handleDeleteProduct = async (id: string) => {
    try {
      const { error } = await supabase
        .from('pickles')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: "Product deleted",
        description: "The product has been deleted successfully",
      });
      
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    }
  };

  const handleAddCategory = async (data) => {
    try {
      const { error } = await supabase
        .from('categories')
        .insert([data]);
        
      if (error) throw error;
      
      toast({
        title: "Category added",
        description: "The category has been added successfully",
      });
      
      setIsAddingCategory(false);
      categoryForm.reset();
      fetchCategories();
    } catch (error) {
      console.error("Error adding category:", error);
      toast({
        title: "Error",
        description: "Failed to add category",
        variant: "destructive",
      });
    }
  };

  const handleEditCategory = async (data) => {
    try {
      if (!currentCategory) return;
      
      const { error } = await supabase
        .from('categories')
        .update(data)
        .eq('id', currentCategory.id);
        
      if (error) throw error;
      
      toast({
        title: "Category updated",
        description: "The category has been updated successfully",
      });
      
      setIsEditingCategory(false);
      setCurrentCategory(null);
      categoryForm.reset();
      fetchCategories();
    } catch (error) {
      console.error("Error updating category:", error);
      toast({
        title: "Error",
        description: "Failed to update category",
        variant: "destructive",
      });
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      // Check if any products are using this category
      const { data: productsWithCategory, error: checkError } = await supabase
        .from('pickles')
        .select('id')
        .eq('category_id', id);
        
      if (checkError) throw checkError;
      
      if (productsWithCategory && productsWithCategory.length > 0) {
        toast({
          title: "Cannot delete category",
          description: "This category is being used by products. Remove the products first.",
          variant: "destructive",
        });
        return;
      }
      
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      toast({
        title: "Category deleted",
        description: "The category has been deleted successfully",
      });
      
      fetchCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
      toast({
        title: "Error",
        description: "Failed to delete category",
        variant: "destructive",
      });
    }
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Unknown';
  };

  const renderDashboard = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <UserIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{users.length}</div>
            <p className="text-xs text-muted-foreground pt-1">
              Total registered users
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground pt-1">
              Total pickle products
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categories.length}</div>
            <p className="text-xs text-muted-foreground pt-1">
              Total product categories
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{orders.length}</div>
            <p className="text-xs text-muted-foreground pt-1">
              Orders to be processed
            </p>
          </CardContent>
        </Card>
      </div>
    );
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
            {/* Sidebar */}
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
                  <UserIcon size={18} />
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
            
            {/* Main Content */}
            <div className="flex-1 bg-white rounded-lg shadow-md p-6">
              {activeTab === "dashboard" && (
                <>
                  <h1 className="heading-lg text-pickle-800 mb-6">Dashboard</h1>
                  {renderDashboard()}
                  
                  <div className="mt-8">
                    <h2 className="heading-md text-pickle-700 mb-4">Recent Orders</h2>
                    {loading.orders ? (
                      <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Order ID</TableHead>
                              <TableHead>Customer</TableHead>
                              <TableHead>Date</TableHead>
                              <TableHead>Status</TableHead>
                              <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {orders.slice(0, 3).map((order) => (
                              <TableRow key={order.id}>
                                <TableCell className="font-medium">{order.id}</TableCell>
                                <TableCell>{order.customer}</TableCell>
                                <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                                <TableCell>
                                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                                    order.status === 'Delivered' 
                                      ? 'bg-green-100 text-green-800' 
                                      : order.status === 'Processing'
                                      ? 'bg-blue-100 text-blue-800'
                                      : 'bg-orange-100 text-orange-800'
                                  }`}>
                                    {order.status}
                                  </span>
                                </TableCell>
                                <TableCell className="text-right">₹{order.total.toFixed(2)}</TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                    )}
                  </div>
                </>
              )}
              
              {activeTab === "users" && (
                <>
                  <h1 className="heading-lg text-pickle-800 mb-6">Manage Users</h1>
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
                </>
              )}
              
              {activeTab === "products" && (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="heading-lg text-pickle-800">Manage Products</h1>
                    <Dialog open={isAddingProduct} onOpenChange={setIsAddingProduct}>
                      <DialogTrigger asChild>
                        <Button className="bg-pickle-500 hover:bg-pickle-600">
                          <Plus className="h-4 w-4 mr-2" />
                          Add New Product
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Add New Product</DialogTitle>
                          <DialogDescription>
                            Add a new pickle product to your inventory.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={productForm.handleSubmit(handleAddProduct)}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Name</FormLabel>
                              <Input
                                id="name"
                                className="col-span-3"
                                {...productForm.register('name', { required: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Price (₹)</FormLabel>
                              <Input
                                id="amount"
                                type="number"
                                step="0.01"
                                className="col-span-3"
                                {...productForm.register('amount', { required: true, valueAsNumber: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Quantity</FormLabel>
                              <Input
                                id="quantity"
                                type="number"
                                className="col-span-3"
                                {...productForm.register('quantity', { required: true, valueAsNumber: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Category</FormLabel>
                              <Select 
                                onValueChange={(value) => productForm.setValue('category_id', value)}
                                defaultValue={productForm.getValues('category_id')}
                              >
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map((category) => (
                                    <SelectItem key={category.id} value={category.id}>
                                      {category.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Description</FormLabel>
                              <Textarea
                                id="description"
                                className="col-span-3"
                                {...productForm.register('description')}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button type="button" variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Save Product</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={isEditingProduct} onOpenChange={setIsEditingProduct}>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Edit Product</DialogTitle>
                          <DialogDescription>
                            Update the product details.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={productForm.handleSubmit(handleEditProduct)}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Name</FormLabel>
                              <Input
                                id="name"
                                className="col-span-3"
                                {...productForm.register('name', { required: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Price (₹)</FormLabel>
                              <Input
                                id="amount"
                                type="number"
                                step="0.01"
                                className="col-span-3"
                                {...productForm.register('amount', { required: true, valueAsNumber: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Quantity</FormLabel>
                              <Input
                                id="quantity"
                                type="number"
                                className="col-span-3"
                                {...productForm.register('quantity', { required: true, valueAsNumber: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Category</FormLabel>
                              <Select 
                                onValueChange={(value) => productForm.setValue('category_id', value)}
                                defaultValue={productForm.getValues('category_id')}
                              >
                                <SelectTrigger className="col-span-3">
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                  {categories.map((category) => (
                                    <SelectItem key={category.id} value={category.id}>
                                      {category.name}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Description</FormLabel>
                              <Textarea
                                id="description"
                                className="col-span-3"
                                {...productForm.register('description')}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button type="button" variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Update Product</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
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
                            <TableHead>Quantity</TableHead>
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
                              <TableCell>₹{product.amount.toFixed(2)}</TableCell>
                              <TableCell>{product.quantity}</TableCell>
                              <TableCell>
                                <span className="px-2 py-1 rounded text-xs font-medium bg-cream-200 text-pickle-700">
                                  {product.category_id ? getCategoryName(product.category_id) : 'None'}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 mr-1"
                                  onClick={() => {
                                    setCurrentProduct(product);
                                    setIsEditingProduct(true);
                                  }}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 text-red-500"
                                  onClick={() => handleDeleteProduct(product.id)}
                                >
                                  <Trash className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </>
              )}
              
              {activeTab === "categories" && (
                <>
                  <div className="flex justify-between items-center mb-6">
                    <h1 className="heading-lg text-pickle-800">Manage Categories</h1>
                    <Dialog open={isAddingCategory} onOpenChange={setIsAddingCategory}>
                      <DialogTrigger asChild>
                        <Button className="bg-pickle-500 hover:bg-pickle-600">
                          <Plus className="h-4 w-4 mr-2" />
                          Add New Category
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Add New Category</DialogTitle>
                          <DialogDescription>
                            Add a new product category.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={categoryForm.handleSubmit(handleAddCategory)}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Name</FormLabel>
                              <Input
                                id="name"
                                className="col-span-3"
                                {...categoryForm.register('name', { required: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Description</FormLabel>
                              <Textarea
                                id="description"
                                className="col-span-3"
                                {...categoryForm.register('description')}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button type="button" variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Save Category</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>

                    <Dialog open={isEditingCategory} onOpenChange={setIsEditingCategory}>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Edit Category</DialogTitle>
                          <DialogDescription>
                            Update the category details.
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={categoryForm.handleSubmit(handleEditCategory)}>
                          <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Name</FormLabel>
                              <Input
                                id="name"
                                className="col-span-3"
                                {...categoryForm.register('name', { required: true })}
                              />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                              <FormLabel className="text-right">Description</FormLabel>
                              <Textarea
                                id="description"
                                className="col-span-3"
                                {...categoryForm.register('description')}
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose asChild>
                              <Button type="button" variant="outline">Cancel</Button>
                            </DialogClose>
                            <Button type="submit">Update Category</Button>
                          </DialogFooter>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                  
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
                            <TableHead>Description</TableHead>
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
                              <TableCell>{category.description || 'No description'}</TableCell>
                              <TableCell>{new Date(category.created_at).toLocaleDateString()}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 mr-1"
                                  onClick={() => {
                                    setCurrentCategory(category);
                                    setIsEditingCategory(true);
                                  }}
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0 text-red-500"
                                  onClick={() => handleDeleteCategory(category.id)}
                                >
                                  <Trash className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </>
              )}
              
              {activeTab === "orders" && (
                <>
                  <h1 className="heading-lg text-pickle-800 mb-6">Manage Orders</h1>
                  
                  {loading.orders ? (
                    <div className="flex justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {orders.map((order) => (
                            <TableRow key={order.id}>
                              <TableCell className="font-medium">{order.id}</TableCell>
                              <TableCell>{order.customer}</TableCell>
                              <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                              <TableCell>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${
                                  order.status === 'Delivered' 
                                    ? 'bg-green-100 text-green-800' 
                                    : order.status === 'Processing'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-orange-100 text-orange-800'
                                }`}>
                                  {order.status}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">₹{order.total.toFixed(2)}</TableCell>
                              <TableCell className="text-right">
                                <button
                                  className="text-pickle-600 hover:text-pickle-800 font-medium text-sm mr-2"
                                >
                                  View
                                </button>
                                <button
                                  className="text-pickle-600 hover:text-pickle-800 font-medium text-sm"
                                >
                                  Update
                                </button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  )}
                </>
              )}
              
              {activeTab === "settings" && (
                <>
                  <h1 className="heading-lg text-pickle-800 mb-6">Store Settings</h1>
                  
                  <div className="max-w-2xl">
                    <Card className="mb-6">
                      <CardHeader>
                        <CardTitle>Store Information</CardTitle>
                        <CardDescription>
                          Basic information about your store
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <label htmlFor="storeName" className="text-sm font-medium">
                                Store Name
                              </label>
                              <Input id="storeName" defaultValue="Pickle Palace" />
                            </div>
                            <div className="space-y-2">
                              <label htmlFor="storeEmail" className="text-sm font-medium">
                                Contact Email
                              </label>
                              <Input id="storeEmail" defaultValue="contact@picklepalace.com" />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="storeDescription" className="text-sm font-medium">
                              Store Description
                            </label>
                            <Textarea 
                              id="storeDescription" 
                              defaultValue="The best pickles in town, with a variety of flavors to choose from."
                              rows={3}
                            />
                          </div>
                          <Button className="bg-pickle-500 hover:bg-pickle-600">
                            Save Changes
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle>Payment Settings</CardTitle>
                        <CardDescription>
                          Configure your store's payment methods
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-4">
                          <div className="space-y-4">
                            <div className="flex items-center space-x-2">
                              <input 
                                type="checkbox" 
                                id="paymentCashOnDelivery" 
                                defaultChecked 
                                className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                              />
                              <label htmlFor="paymentCashOnDelivery" className="text-sm font-medium">
                                Cash on Delivery
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="checkbox" 
                                id="paymentCard" 
                                defaultChecked 
                                className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                              />
                              <label htmlFor="paymentCard" className="text-sm font-medium">
                                Credit/Debit Card
                              </label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input 
                                type="checkbox" 
                                id="paymentUPI" 
                                defaultChecked 
                                className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                              />
                              <label htmlFor="paymentUPI" className="text-sm font-medium">
                                UPI
                              </label>
                            </div>
                          </div>
                          <Button className="bg-pickle-500 hover:bg-pickle-600">
                            Save Changes
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </div>
                </>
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
