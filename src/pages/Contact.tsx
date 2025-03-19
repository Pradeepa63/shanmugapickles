
import { useState } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Message Sent",
        description: "Thank you for reaching out! We'll get back to you soon.",
      });
      setName("");
      setEmail("");
      setMessage("");
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-20 md:pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-display font-bold text-pickle-700 mb-4">
              Get in Touch
            </h1>
            <p className="text-lg text-pickle-600 max-w-2xl mx-auto">
              Have questions, suggestions, or just want to share your pickle love? We'd love to hear from you!
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
              <h2 className="text-2xl font-display font-semibold text-pickle-700 mb-6">
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-pickle-600 mb-1">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 border border-pickle-200 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-pickle-600 mb-1">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-pickle-200 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-pickle-600 mb-1">
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full min-h-[150px] px-4 py-2 border border-pickle-200 rounded-md focus:outline-none focus:ring-2 focus:ring-pickle-500"
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-6 py-3 bg-pickle-600 text-white rounded-md hover:bg-pickle-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </div>
            
            <div>
              <div className="bg-cream-100 rounded-lg p-6 md:p-8 mb-8">
                <h2 className="text-2xl font-display font-semibold text-pickle-700 mb-6">
                  Contact Information
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="h-5 w-5 text-pickle-600 mt-1 mr-3" />
                    <div>
                      <h3 className="font-medium text-pickle-700">Address</h3>
                      <p className="text-pickle-600">123 Pickle Lane</p>
                      <p className="text-pickle-600">Crunchville, PK 54321</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="h-5 w-5 text-pickle-600 mt-1 mr-3" />
                    <div>
                      <h3 className="font-medium text-pickle-700">Phone</h3>
                      <p className="text-pickle-600">(555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="h-5 w-5 text-pickle-600 mt-1 mr-3" />
                    <div>
                      <h3 className="font-medium text-pickle-700">Email</h3>
                      <p className="text-pickle-600">hello@picklejar.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Clock className="h-5 w-5 text-pickle-600 mt-1 mr-3" />
                    <div>
                      <h3 className="font-medium text-pickle-700">Hours</h3>
                      <p className="text-pickle-600">Monday - Friday: 9am - 5pm</p>
                      <p className="text-pickle-600">Saturday: 10am - 4pm</p>
                      <p className="text-pickle-600">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
                <h2 className="text-2xl font-display font-semibold text-pickle-700 mb-6">
                  Frequently Asked Questions
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium text-pickle-700">Do you ship internationally?</h3>
                    <p className="text-pickle-600 text-sm">Currently, we only ship within the continental United States. We're working on expanding our shipping options.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-pickle-700">How long do your pickles last?</h3>
                    <p className="text-pickle-600 text-sm">Our pickles stay fresh for up to 6 months when unopened. Once opened, they should be refrigerated and consumed within 4 weeks.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-pickle-700">Do you offer wholesale options?</h3>
                    <p className="text-pickle-600 text-sm">Yes! We work with specialty food shops, restaurants, and markets. Contact us for wholesale inquiries.</p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-pickle-700">Can I visit your facility?</h3>
                    <p className="text-pickle-600 text-sm">We offer tours of our pickle factory every Saturday. Reservations are required, so please contact us to schedule your visit.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
