
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PaymentProcessingDialogProps {
  isOpen: boolean;
}

const PaymentProcessingDialog = ({ isOpen }: PaymentProcessingDialogProps) => {
  return (
    <Dialog open={isOpen} modal>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Processing Payment</DialogTitle>
        </DialogHeader>
        <div className="flex items-center justify-center p-6">
          <Loader2 className="h-8 w-8 animate-spin text-pickle-500 mr-2" />
          <p>Please wait while we connect to the payment gateway...</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentProcessingDialog;
