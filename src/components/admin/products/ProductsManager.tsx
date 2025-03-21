
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Package, Loader2, Plus, Edit, Trash } from "lucide-react";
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
import ProductList from "./ProductList";
import ProductActions from "./ProductActions";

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

  const handleProductEdit = (product: ProductData) => {
    setCurrentProduct(product);
    setIsEditingProduct(true);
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
        <ProductList 
          products={products} 
          categories={categories} 
          onEdit={handleProductEdit} 
          onDelete={handleDeleteProduct} 
        />
      )}
    </>
  );
};

export default ProductsManager;
