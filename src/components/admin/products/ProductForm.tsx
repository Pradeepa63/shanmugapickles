import { useState } from "react";
import { 
  DialogClose, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription 
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormLabel } from "@/components/ui/form";
import { Image, Loader2, Upload } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

type ProductFormProps = {
  onSubmit: (data: any) => Promise<void>;
  categories: any[];
  defaultValues?: {
    name: string;
    amount: number;
    quantity: number;
    description: string;
    category_id: string;
    image?: string;
  };
  title: string;
  description: string;
  submitLabel: string;
};

const ProductForm = ({ 
  onSubmit, 
  categories, 
  defaultValues = {
    name: "",
    amount: 0,
    quantity: 0,
    description: "",
    category_id: "",
    image: "",
  },
  title,
  description,
  submitLabel
}: ProductFormProps) => {
  const [formData, setFormData] = useState(defaultValues);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(defaultValues.image || null);
  const [isUploading, setIsUploading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCategoryChange = (value: string) => {
    setFormData((prev) => ({ ...prev, category_id: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let imageUrl = formData.image;
    if (imageFile) {
      setIsUploading(true);
      try {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
        const filePath = `product-images/${fileName}`;
        
        const { error: uploadError, data: uploadData } = await supabase.storage
          .from('pickles')
          .upload(filePath, imageFile);
          
        if (uploadError) throw uploadError;
        const { data: urlData } = supabase.storage
          .from('pickles')
          .getPublicUrl(filePath);
          
        imageUrl = urlData.publicUrl;
      } catch (error) {
        console.error("Error uploading image:", error);
      } finally {
        setIsUploading(false);
      }
    }

    await onSubmit({ ...formData, image: imageUrl });
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>
      <form onSubmit={handleFormSubmit}>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Name</FormLabel>
            <Input
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Price (₹)</FormLabel>
            <Input
              name="amount"
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={handleInputChange}
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Quantity</FormLabel>
            <Input
              name="quantity"
              type="number"
              value={formData.quantity}
              onChange={handleInputChange}
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Category</FormLabel>
            <Select 
              value={formData.category_id} 
              onValueChange={handleCategoryChange}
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
            <FormLabel className="text-right">Image</FormLabel>
            <div className="col-span-3">
              <div className="flex flex-col gap-2">
                {imagePreview && (
                  <div className="relative w-32 h-32 bg-cream-100 rounded-md overflow-hidden">
                    <img 
                      src={imagePreview} 
                      alt="Product preview" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label 
                    htmlFor="image-upload" 
                    className="px-3 py-2 border border-cream-300 rounded-md bg-white hover:bg-cream-50 cursor-pointer flex items-center gap-2 text-sm"
                  >
                    <Upload size={16} />
                    {imageFile ? 'Change Image' : 'Upload Image'}
                  </label>
                  <span className="text-sm text-pickle-500">
                    {imageFile?.name || ''}
                  </span>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Description</FormLabel>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit" disabled={isUploading}>
            {isUploading && <Loader2 size={16} className="animate-spin mr-2" />}
            {submitLabel}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
};

export default ProductForm;
