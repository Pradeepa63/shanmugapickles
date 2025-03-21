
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

type CategoryFormProps = {
  onSubmit: (data: any) => Promise<void>;
  defaultValues?: {
    name: string;
    description: string;
  };
  title: string;
  description: string;
  submitLabel: string;
};

const CategoryForm = ({ 
  onSubmit, 
  defaultValues = {
    name: '',
    description: ''
  },
  title,
  description,
  submitLabel
}: CategoryFormProps) => {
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

export default CategoryForm;
