
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type OrderItemData = {
  id: string;
  order_id: string;
  product_id: string;
  price: number;
  quantity: number;
  created_at: string;
  product_name?: string;
};

type OrderItemsProps = {
  orderId: string;
};

const OrderItems = ({ orderId }: OrderItemsProps) => {
  const [orderItems, setOrderItems] = useState<OrderItemData[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (orderId) {
      fetchOrderItems();
    }
  }, [orderId]);

  const fetchOrderItems = async () => {
    try {
      setLoading(true);
      
      // Fetch order items
      const { data: itemsData, error: itemsError } = await supabase
        .from("order_items")
        .select("*")
        .eq("order_id", orderId);
        
      if (itemsError) throw itemsError;
      
      // Fetch product details for each item
      const itemsWithProductNames = await Promise.all(
        (itemsData || []).map(async (item) => {
          try {
            const { data: productData, error: productError } = await supabase
              .from("pickles")
              .select("name")
              .eq("id", item.product_id)
              .maybeSingle();
              
            if (productError) throw productError;
            
            return {
              ...item,
              product_name: productData?.name || "Unknown Product"
            };
          } catch (err) {
            console.error("Error fetching product:", err);
            return {
              ...item,
              product_name: "Unknown Product"
            };
          }
        })
      );
      
      setOrderItems(itemsWithProductNames);
      
    } catch (error) {
      console.error("Error fetching order items:", error);
      toast({
        title: "Error",
        description: "Failed to load order items",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center p-4">
        <Loader2 className="h-8 w-8 animate-spin text-pickle-500" />
      </div>
    );
  }

  if (orderItems.length === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-muted-foreground">No items found for this order</p>
      </div>
    );
  }

  return (
    <div className="mt-4 border rounded-md">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product</TableHead>
            <TableHead>Quantity</TableHead>
            <TableHead>Price</TableHead>
            <TableHead>Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orderItems.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.product_name}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>₹{item.price.toFixed(2)}</TableCell>
              <TableCell>₹{(item.price * item.quantity).toFixed(2)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default OrderItems;
