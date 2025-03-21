
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Tag, Loader2, Plus, Edit, Trash } from "lucide-react";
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
import CategoryForm from "./CategoryForm";

type CategoryData = {
  id: string;
  name: string;
  description: string;
  created_at: string;
};

type CategoriesManagerProps = {
  categories: CategoryData[];
  loading: boolean;
  fetchCategories: () => Promise<void>;
};

const CategoriesManager = ({ categories, loading, fetchCategories }: CategoriesManagerProps) => {
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [isEditingCategory, setIsEditingCategory] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<CategoryData | null>(null);
  const { toast } = useToast();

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

  return (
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
            <CategoryForm 
              onSubmit={handleAddCategory}
              title="Add New Category"
              description="Add a new product category."
              submitLabel="Save Category"
            />
          </DialogContent>
        </Dialog>

        <Dialog open={isEditingCategory} onOpenChange={setIsEditingCategory}>
          <DialogContent className="sm:max-w-[425px]">
            <CategoryForm 
              onSubmit={handleEditCategory}
              defaultValues={currentCategory ? {
                name: currentCategory.name,
                description: currentCategory.description || ''
              } : undefined}
              title="Edit Category"
              description="Update the category details."
              submitLabel="Update Category"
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
  );
};

export default CategoriesManager;
