
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Package, Loader2, Plus, Edit, Trash, Image as ImageIcon } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";
import ProductForm from "./ProductForm";

type ProductData = {
  id: string;
  name: string;
  amount: number;
  quantity: number;
  description: string;
  category_id: string;
  created_at: string;
  image?: string;
};

type ProductsManagerProps = {
  products: ProductData[];
  categories: any[];
  loading: boolean;
  fetchProducts: () => Promise<void>;
};

const ProductsManager = ({ products, categories, loading, fetchProducts }: ProductsManagerProps) => {
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<ProductData | null>(null);
  const { toast } = useToast();

  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Unknown';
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

  return (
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
            <ProductForm 
              onSubmit={handleAddProduct} 
              categories={categories}
              title="Add New Product"
              description="Add a new pickle product to your inventory."
              submitLabel="Save Product"
            />
          </DialogContent>
        </Dialog>

        <Dialog open={isEditingProduct} onOpenChange={setIsEditingProduct}>
          <DialogContent className="sm:max-w-[425px]">
            <ProductForm 
              onSubmit={handleEditProduct} 
              categories={categories}
              defaultValues={currentProduct ? {
                name: currentProduct.name,
                amount: currentProduct.amount,
                quantity: currentProduct.quantity,
                description: currentProduct.description || '',
                category_id: currentProduct.category_id || '',
                image: currentProduct.image || ''
              } : undefined}
              title="Edit Product"
              description="Update the product details."
              submitLabel="Update Product"
            />
          </DialogContent>
        </Dialog>
      </div>
      
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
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
                    <div className="flex items-center gap-3">
                      {product.image ? (
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="h-10 w-10 rounded object-cover" 
                        />
                      ) : (
                        <div className="h-10 w-10 flex items-center justify-center bg-cream-100 rounded">
                          <Package className="h-5 w-5 text-pickle-400" />
                        </div>
                      )}
                      <span>{product.name}</span>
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
  );
};

export default ProductsManager;
