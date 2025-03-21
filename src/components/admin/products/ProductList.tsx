
import { Package } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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

type ProductListProps = {
  products: ProductData[];
  categories: any[];
  onEdit: (product: ProductData) => void;
  onDelete: (id: string) => void;
};

const ProductList = ({ products, categories, onEdit, onDelete }: ProductListProps) => {
  const getCategoryName = (categoryId: string) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.name : 'Unknown';
  };

  return (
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
                <ProductActions 
                  product={product} 
                  onEdit={() => onEdit(product)} 
                  onDelete={() => onDelete(product.id)} 
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProductList;
