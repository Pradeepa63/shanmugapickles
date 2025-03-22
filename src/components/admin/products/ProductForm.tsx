
import { useForm } from "react-hook-form";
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
    name: '',
    amount: 0,
    quantity: 0,
    description: '',
    category_id: '',
    image: ''
  },
  title,
  description,
  submitLabel
}: ProductFormProps) => {
  const form = useForm({ defaultValues });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(defaultValues.image || null);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultValues.category_id || '');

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

  const handleFormSubmit = async (data: any) => {
    let imageUrl = defaultValues.image || null;
    
    if (imageFile) {
      setIsUploading(true);
      
      try {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(2, 15)}_${Date.now()}.${fileExt}`;
        const filePath = `product-images/${fileName}`;
        
        // Create bucket if it doesn't exist
        const { data: bucketData, error: bucketError } = await supabase.storage.getBucket('pickles');
        if (bucketError && bucketError.message.includes('not found')) {
          await supabase.storage.createBucket('pickles', {
            public: true
          });
        }
        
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
    
    // Make sure the category_id is set
    const formData = {
      ...data,
      image: imageUrl,
      category_id: selectedCategory || data.category_id
    };
    
    await onSubmit(formData);
  };
  
  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>
          {description}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={form.handleSubmit(handleFormSubmit)}>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Name</FormLabel>
            <Input
              id="name"
              className="col-span-3"
              {...form.register('name', { required: true })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Price (₹)</FormLabel>
            <Input
              id="amount"
              type="number"
              step="0.01"
              className="col-span-3"
              {...form.register('amount', { required: true, valueAsNumber: true })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Quantity</FormLabel>
            <Input
              id="quantity"
              type="number"
              className="col-span-3"
              {...form.register('quantity', { required: true, valueAsNumber: true })}
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <FormLabel className="text-right">Category</FormLabel>
            <Select 
              value={selectedCategory} 
              onValueChange={(value) => {
                setSelectedCategory(value);
                form.setValue('category_id', value);
              }}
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
              id="description"
              className="col-span-3"
              {...form.register('description')}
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
