import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-serif font-bold mb-8 text-center">Our Story</h1>
          
          <div className="prose prose-lg max-w-none space-y-6">
            <p className="text-lg text-muted-foreground">
              Welcome to Serene Saffron, where passion meets excellence. Founded in 2020, 
              we set out with a simple mission: to bring the world's finest saffron to your table, 
              enhancing wellness and elevating culinary experiences.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground">
              We believe that saffron is more than just a spice. It's a precious gift from nature, 
              rich in tradition and therapeutic properties. Each thread represents centuries of 
              cultivation wisdom and the promise of enhanced wellness and extraordinary flavor.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">Quality & Sustainability</h2>
            <p className="text-muted-foreground">
              Our saffron is sourced from certified organic farms, carefully harvested by hand, 
              and tested for purity and potency. We're committed to fair trade practices and 
              sustainable farming, ensuring both the highest quality product and respect for 
              the artisans and environment that make it possible.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">The Process</h2>
            <p className="text-muted-foreground">
              Every Serene Saffron thread is carefully selected and tested to ensure premium quality. 
              From working with trusted farms to rigorous quality control, we take pride in every 
              step of the sourcing process. Our dedication to excellence means you receive a product 
              that's not just authentic, but delivers the rich color, aroma, and health benefits that 
              pure saffron is renowned for.
            </p>

            <div className="bg-muted p-8 rounded-lg mt-12">
              <h3 className="text-2xl font-serif font-semibold mb-4">Our Commitment</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 100% pure, organic saffron</li>
                <li>• Sustainable farming practices</li>
                <li>• Hand-harvested with care</li>
                <li>• Fair trade certified</li>
                <li>• Supporting farming communities</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;