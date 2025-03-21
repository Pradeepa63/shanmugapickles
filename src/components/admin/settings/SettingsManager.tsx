
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const SettingsManager = () => {
  return (
    <>
      <h1 className="heading-lg text-pickle-800 mb-6">Store Settings</h1>
      
      <div className="max-w-2xl">
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Store Information</CardTitle>
            <CardDescription>
              Basic information about your store
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="storeName" className="text-sm font-medium">
                    Store Name
                  </label>
                  <Input id="storeName" defaultValue="Pickle Palace" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="storeEmail" className="text-sm font-medium">
                    Contact Email
                  </label>
                  <Input id="storeEmail" defaultValue="contact@picklepalace.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="storeDescription" className="text-sm font-medium">
                  Store Description
                </label>
                <Textarea 
                  id="storeDescription" 
                  defaultValue="The best pickles in town, with a variety of flavors to choose from."
                  rows={3}
                />
              </div>
              <Button className="bg-pickle-500 hover:bg-pickle-600">
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Payment Settings</CardTitle>
            <CardDescription>
              Configure your store's payment methods
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="paymentCashOnDelivery" 
                    defaultChecked 
                    className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                  />
                  <label htmlFor="paymentCashOnDelivery" className="text-sm font-medium">
                    Cash on Delivery
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="paymentCard" 
                    defaultChecked 
                    className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                  />
                  <label htmlFor="paymentCard" className="text-sm font-medium">
                    Credit/Debit Card
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="checkbox" 
                    id="paymentUPI" 
                    defaultChecked 
                    className="h-4 w-4 rounded border-gray-300 text-pickle-600 focus:ring-pickle-500"
                  />
                  <label htmlFor="paymentUPI" className="text-sm font-medium">
                    UPI
                  </label>
                </div>
              </div>
              <Button className="bg-pickle-500 hover:bg-pickle-600">
                Save Changes
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
};

export default SettingsManager;
