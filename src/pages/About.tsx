
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle 
} from "@/components/ui/card";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow pt-20 md:pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-display font-bold text-pickle-700 mb-4">
              Our Pickle Story
            </h1>
            <p className="text-lg text-pickle-600 max-w-2xl mx-auto">
              From humble beginnings to crafting the finest artisanal pickles, discover the passion behind PickleJar.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div>
              <img 
                src="/placeholder.svg" 
                alt="Our pickle farm" 
                className="rounded-lg shadow-md h-full object-cover" 
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-display font-semibold text-pickle-700 mb-4">
                Our Beginning
              </h2>
              <p className="text-pickle-600 mb-4">
                PickleJar was founded in 2010 by a family with a passion for preserving traditions and flavors. What started as small-batch pickle making in a home kitchen has grown into a beloved artisanal pickle brand dedicated to quality and sustainability.
              </p>
              <p className="text-pickle-600">
                We believe that the best pickles come from the freshest ingredients, time-honored techniques, and a dash of creativity. Every jar we produce is crafted with care, using locally sourced ingredients whenever possible.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-pickle-700">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-pickle-600">
                  To preserve traditions while innovating with flavor, bringing joy to pickle enthusiasts everywhere through sustainable, high-quality products.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-pickle-700">Our Values</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-pickle-600">
                  Quality, sustainability, community, and creativity guide everything we do, from sourcing ingredients to building relationships with our customers.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-pickle-700">Our Commitment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-pickle-600">
                  We're committed to environmentally friendly practices, supporting local farmers, and creating products that bring people together through shared culinary experiences.
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="bg-cream-100 rounded-lg p-8 mb-16">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-pickle-700 mb-4 text-center">
              The PickleJar Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
              <div className="text-center">
                <div className="bg-pickle-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">1</div>
                <h3 className="font-medium text-pickle-700 mb-2">Source</h3>
                <p className="text-pickle-600 text-sm">We partner with local farms for the freshest ingredients</p>
              </div>
              <div className="text-center">
                <div className="bg-pickle-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">2</div>
                <h3 className="font-medium text-pickle-700 mb-2">Prepare</h3>
                <p className="text-pickle-600 text-sm">Hand-cut vegetables and house-made brines</p>
              </div>
              <div className="text-center">
                <div className="bg-pickle-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">3</div>
                <h3 className="font-medium text-pickle-700 mb-2">Ferment</h3>
                <p className="text-pickle-600 text-sm">Small-batch fermentation for optimal flavor development</p>
              </div>
              <div className="text-center">
                <div className="bg-pickle-500 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">4</div>
                <h3 className="font-medium text-pickle-700 mb-2">Share</h3>
                <p className="text-pickle-600 text-sm">Packaged with care and delivered to your table</p>
              </div>
            </div>
          </div>
          
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-display font-semibold text-pickle-700 mb-4">
              Join Our Pickle Community
            </h2>
            <p className="text-pickle-600 max-w-2xl mx-auto mb-8">
              Follow us on social media for recipes, pickle tips, and to share your PickleJar moments. We love seeing how our pickles bring joy to your table!
            </p>
            <div className="flex justify-center space-x-4">
              <a href="#" className="px-6 py-3 bg-pickle-600 text-white rounded-md hover:bg-pickle-700 transition-colors">
                Follow Us
              </a>
              <a href="/contact" className="px-6 py-3 border border-pickle-600 text-pickle-600 rounded-md hover:bg-pickle-50 transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
