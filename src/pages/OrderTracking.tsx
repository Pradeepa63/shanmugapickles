
import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Search, 
  CheckCircle, 
  Clock, 
  Package, 
  Truck, 
  AlertTriangle,
  Home
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

interface OrderStatus {
  status: 'processing' | 'shipped' | 'delivered' | 'not-found';
  orderNumber: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: string;
  steps?: {
    label: string;
    date: string;
    completed: boolean;
    current: boolean;
  }[];
}

const OrderTracking = () => {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [orderStatus, setOrderStatus] = useState<OrderStatus | null>(null);
  const [error, setError] = useState("");
  
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!orderNumber.trim()) {
      setError("Please enter an order number");
      return;
    }
    
    if (!email.trim()) {
      setError("Please enter your email address");
      return;
    }
    
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid email address");
      return;
    }
    
    // Start searching animation
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      
      // Check if order exists in our fake database
      // For demo purposes, we'll show different statuses based on input
      if (orderNumber.toLowerCase().includes('not')) {
        setOrderStatus({
          status: 'not-found',
          orderNumber,
          customer: '',
          email,
          date: '',
          items: 0,
          total: 0
        });
      } else if (orderNumber.toLowerCase().includes('del')) {
        setOrderStatus({
          status: 'delivered',
          orderNumber,
          customer: 'John Doe',
          email,
          date: '2023-06-15',
          items: 3,
          total: 37.97,
          trackingNumber: 'TRK123456789',
          carrier: 'FedEx',
          estimatedDelivery: 'Delivered on June 18, 2023',
          steps: [
            {
              label: 'Order Placed',
              date: 'June 15, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Processing',
              date: 'June 16, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Shipped',
              date: 'June 17, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Delivered',
              date: 'June 18, 2023',
              completed: true,
              current: true
            }
          ]
        });
      } else if (orderNumber.toLowerCase().includes('ship')) {
        setOrderStatus({
          status: 'shipped',
          orderNumber,
          customer: 'Jane Smith',
          email,
          date: '2023-06-20',
          items: 2,
          total: 24.98,
          trackingNumber: 'TRK987654321',
          carrier: 'UPS',
          estimatedDelivery: 'Estimated delivery on June 23, 2023',
          steps: [
            {
              label: 'Order Placed',
              date: 'June 20, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Processing',
              date: 'June 21, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Shipped',
              date: 'June 22, 2023',
              completed: true,
              current: true
            },
            {
              label: 'Delivered',
              date: 'Estimated June 23, 2023',
              completed: false,
              current: false
            }
          ]
        });
      } else {
        setOrderStatus({
          status: 'processing',
          orderNumber,
          customer: 'Sam Johnson',
          email,
          date: '2023-06-22',
          items: 1,
          total: 8.99,
          estimatedDelivery: 'Estimated shipping on June 24, 2023',
          steps: [
            {
              label: 'Order Placed',
              date: 'June 22, 2023',
              completed: true,
              current: false
            },
            {
              label: 'Processing',
              date: 'June 23, 2023',
              completed: false,
              current: true
            },
            {
              label: 'Shipped',
              date: 'Estimated June 24, 2023',
              completed: false,
              current: false
            },
            {
              label: 'Delivered',
              date: 'Estimated June 27, 2023',
              completed: false,
              current: false
            }
          ]
        });
      }
    }, 1500);
  };
  
  // Handle search again
  const handleSearchAgain = () => {
    setOrderStatus(null);
    setOrderNumber("");
    setEmail("");
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4">
          <h1 className="heading-lg text-pickle-800 mb-6">Track Your Order</h1>
          
          {!orderStatus ? (
            <div className="max-w-xl mx-auto">
              <div className="bg-white rounded-lg shadow-sm p-8">
                <p className="text-pickle-600 mb-6">
                  Enter your order number and email address to track your package.
                </p>
                
                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <label className="block text-pickle-700 mb-1">
                      Order Number *
                    </label>
                    <input
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="e.g. PJ12345"
                      className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                    />
                  </div>
                  
                  <div className="mb-6">
                    <label className="block text-pickle-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="The email you used for your order"
                      className="w-full px-4 py-2 border border-cream-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                    />
                  </div>
                  
                  {error && (
                    <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-md text-sm">
                      {error}
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSearching}
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    {isSearching ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Searching...
                      </>
                    ) : (
                      <>
                        <Search size={18} />
                        Track Order
                      </>
                    )}
                  </button>
                </form>
                
                <div className="mt-8 border-t border-cream-200 pt-6 text-center">
                  <p className="text-pickle-600 mb-4">
                    Don't have your order number?
                  </p>
                  <Link to="/contact" className="text-pickle-700 font-medium hover:text-pickle-800 transition-colors">
                    Contact Customer Service
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto animate-fade-in">
              {orderStatus.status === 'not-found' ? (
                <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                  <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-100">
                    <AlertTriangle size={32} className="text-yellow-600" />
                  </div>
                  <h2 className="heading-md text-pickle-800 mb-3">Order Not Found</h2>
                  <p className="text-pickle-600 mb-6">
                    We couldn't find an order with the number <strong>{orderStatus.orderNumber}</strong> associated with the email <strong>{orderStatus.email}</strong>.
                  </p>
                  <p className="text-pickle-600 mb-8">
                    Please check your information and try again, or contact customer service for assistance.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button onClick={handleSearchAgain} className="btn-primary">
                      Try Again
                    </button>
                    <Link to="/contact" className="btn-outline">
                      Contact Support
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                  {/* Order Status Header */}
                  <div className={`p-6 ${
                    orderStatus.status === 'delivered'
                      ? 'bg-green-50'
                      : orderStatus.status === 'shipped'
                      ? 'bg-blue-50'
                      : 'bg-yellow-50'
                  }`}>
                    <div className="flex items-center gap-3">
                      {orderStatus.status === 'delivered' ? (
                        <CheckCircle size={24} className="text-green-600" />
                      ) : orderStatus.status === 'shipped' ? (
                        <Truck size={24} className="text-blue-600" />
                      ) : (
                        <Clock size={24} className="text-yellow-600" />
                      )}
                      <div>
                        <h2 className="text-xl font-display font-medium text-pickle-800">
                          {orderStatus.status === 'delivered'
                            ? 'Delivered'
                            : orderStatus.status === 'shipped'
                            ? 'Shipped'
                            : 'Processing'}
                        </h2>
                        <p className={`text-sm ${
                          orderStatus.status === 'delivered'
                            ? 'text-green-600'
                            : orderStatus.status === 'shipped'
                            ? 'text-blue-600'
                            : 'text-yellow-600'
                        }`}>
                          {orderStatus.estimatedDelivery}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Order Details */}
                  <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      <div>
                        <h3 className="font-medium text-pickle-800 mb-2">
                          Order Information
                        </h3>
                        <ul className="space-y-2 text-pickle-600">
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Order Number:</span>
                            {orderStatus.orderNumber}
                          </li>
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Order Date:</span>
                            {orderStatus.date}
                          </li>
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Items:</span>
                            {orderStatus.items}
                          </li>
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Total:</span>
                            ${orderStatus.total.toFixed(2)}
                          </li>
                        </ul>
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-pickle-800 mb-2">
                          Customer Information
                        </h3>
                        <ul className="space-y-2 text-pickle-600">
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Name:</span>
                            {orderStatus.customer}
                          </li>
                          <li>
                            <span className="inline-block w-32 text-pickle-500">Email:</span>
                            {orderStatus.email}
                          </li>
                          {(orderStatus.status === 'shipped' || orderStatus.status === 'delivered') && (
                            <>
                              <li>
                                <span className="inline-block w-32 text-pickle-500">Carrier:</span>
                                {orderStatus.carrier}
                              </li>
                              <li>
                                <span className="inline-block w-32 text-pickle-500">Tracking #:</span>
                                {orderStatus.trackingNumber}
                              </li>
                            </>
                          )}
                        </ul>
                      </div>
                    </div>
                    
                    {/* Tracking Timeline */}
                    {orderStatus.steps && (
                      <div className="mb-8">
                        <h3 className="font-medium text-pickle-800 mb-4">
                          Shipping Status
                        </h3>
                        <div className="relative">
                          {/* Progress Bar */}
                          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-cream-200 z-0"></div>
                          
                          {/* Steps */}
                          <div className="relative z-10 space-y-6">
                            {orderStatus.steps.map((step, index) => (
                              <div key={index} className="flex">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                                  step.completed
                                    ? step.current
                                      ? 'bg-pickle-100 border-2 border-pickle-500 text-pickle-600'
                                      : 'bg-pickle-500 text-white'
                                    : 'bg-cream-100 text-pickle-400'
                                }`}>
                                  {index === 0 ? (
                                    <Package size={20} />
                                  ) : index === 1 ? (
                                    <Clock size={20} />
                                  ) : index === 2 ? (
                                    <Truck size={20} />
                                  ) : (
                                    <Home size={20} />
                                  )}
                                </div>
                                <div className="ml-4">
                                  <h4 className={`font-medium ${
                                    step.current ? 'text-pickle-800' : 'text-pickle-700'
                                  }`}>
                                    {step.label}
                                  </h4>
                                  <p className={`text-sm ${
                                    step.completed ? 'text-pickle-600' : 'text-pickle-500'
                                  }`}>
                                    {step.date}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={handleSearchAgain}
                        className="btn-outline"
                      >
                        Track Another Order
                      </button>
                      
                      {orderStatus.status === 'shipped' && orderStatus.trackingNumber && (
                        <a
                          href="#"
                          className="btn-primary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View Carrier Tracking
                        </a>
                      )}
                      
                      <Link to="/contact" className="btn-secondary">
                        Need Help?
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default OrderTracking;
