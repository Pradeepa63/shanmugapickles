
import { Edit, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";

type ProductActionsProps = {
  product: any;
  onEdit: () => void;
  onDelete: () => void;
};

const ProductActions = ({ product, onEdit, onDelete }: ProductActionsProps) => {
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 mr-1"
        onClick={onEdit}
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        className="h-8 w-8 p-0 text-red-500"
        onClick={onDelete}
      >
        <Trash className="h-4 w-4" />
      </Button>
    </>
  );
};

export default ProductActions;
