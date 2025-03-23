
interface PaymentSelectorProps {
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
}

const PaymentSelector = ({ paymentMethod, setPaymentMethod }: PaymentSelectorProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
      <h2 className="heading-md text-pickle-700 mb-4">Payment Information</h2>
      <select
        name="paymentMethod"
        value={paymentMethod}
        onChange={(e) => setPaymentMethod(e.target.value)}
        className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-pickle-500"
      >
        <option value="cod">Cash on Delivery</option>
        <option value="online">Online Payment</option>
      </select>
    </div>
  );
};

export default PaymentSelector;
