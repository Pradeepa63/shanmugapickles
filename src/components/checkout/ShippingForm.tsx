
import { Input } from "@/components/ui/input";

interface ShippingFormProps {
  formData: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
  };
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ShippingForm = ({ formData, handleInputChange }: ShippingFormProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="heading-md text-pickle-700 mb-4">Contact Information</h2>
        <Input
          type="text"
          name="firstName"
          placeholder="First Name"
          className="mb-4"
          value={formData.firstName}
          onChange={handleInputChange}
          required
        />
        <Input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className="mb-4"
          value={formData.lastName}
          onChange={handleInputChange}
          required
        />
        <Input
          type="email"
          name="email"
          placeholder="Email"
          className="mb-4"
          value={formData.email}
          onChange={handleInputChange}
          required
        />
        <Input
          type="tel"
          name="phone"
          placeholder="Phone"
          className="mb-4"
          value={formData.phone}
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="heading-md text-pickle-700 mb-4">Shipping Information</h2>
        <Input
          type="text"
          name="address"
          placeholder="Address"
          className="mb-4"
          value={formData.address}
          onChange={handleInputChange}
          required
        />
        <Input
          type="text"
          name="city"
          placeholder="City"
          className="mb-4"
          value={formData.city}
          onChange={handleInputChange}
          required
        />
        <Input
          type="text"
          name="state"
          placeholder="State"
          className="mb-4"
          value={formData.state}
          onChange={handleInputChange}
          required
        />
        <Input
          type="text"
          name="zipCode"
          placeholder="Zip Code"
          className="mb-4"
          value={formData.zipCode}
          onChange={handleInputChange}
          required
        />
      </div>
    </div>
  );
};

export default ShippingForm;
