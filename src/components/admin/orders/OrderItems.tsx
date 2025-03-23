
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2 } from "lucide-react";

type OrderItem = {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product_name?: string;
  created_at: string;
};

type OrderItemsProps = {
  orderId: string;
};

const OrderItems = ({ orderId }: OrderItemsProps) => {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrderItems = async () => {
      try {
        setLoading(true);
        // Get order items for this order
        const { data: items, error: itemsError } = await supabase
          .from('order_items')
          .select('*')
          .eq('order_id', orderId);

        if (itemsError) throw itemsError;

        // For each order item, get the product name
        const itemsWithProductNames = await Promise.all(
          items.map(async (item) => {
            const { data: product } = await supabase
              .from('products')
              .select('name')
              .eq('id', item.product_id)
              .single();
              
            return {
              ...item,
              product_name: product?.name || 'Unknown Product'
            };
          })
        );

        setOrderItems(itemsWithProductNames);
      } catch (err) {
        console.error("Error fetching order items:", err);
        setError("Failed to load order items");
      } finally {
        setLoading(false);
      }
    };

    fetchOrderItems();
  }, [orderId]);

  if (loading) {
    return (
      <div className="flex justify-center p-4">
        <Loader2 className="h-6 w-6 animate-spin text-pickle-500" />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 p-4">{error}</div>;
  }

  if (orderItems.length === 0) {
    return <div className="text-gray-500 p-4">No items in this order</div>;
  }

  return (
    <div className="border rounded-md mt-4">
      <h3 className="font-medium text-pickle-700 p-4 bg-pickle-50 rounded-t-md">Order Items</h3>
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
              <TableCell>₹{(item.quantity * item.price).toFixed(2)}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell colSpan={3} className="text-right font-medium">Order Total:</TableCell>
            <TableCell className="font-bold">
              ₹{orderItems.reduce((sum, item) => sum + (item.quantity * item.price), 0).toFixed(2)}
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default OrderItems;
