
import { useForm } from "react-hook-form";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ProductFormProps = {
  onSubmit: (data: any) => Promise<void>;
  categories: any[];
  defaultValues?: {
    name: string;
    amount: number;
    quantity: number;
    description: string;
    category_id: string;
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
    category_id: ''
  },
  title,
  description,
  submitLabel
}: ProductFormProps) => {
  const form = useForm({ defaultValues });

  return (
    <>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>
          {description}
        </DialogDescription>
      </DialogHeader>
      <form onSubmit={form.handleSubmit(onSubmit)}>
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
              onValueChange={(value) => form.setValue('category_id', value)}
              defaultValue={form.getValues('category_id')}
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
              {...form.register('description')}
            />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">Cancel</Button>
          </DialogClose>
          <Button type="submit">{submitLabel}</Button>
        </DialogFooter>
      </form>
    </>
  );
};

export default ProductForm;
