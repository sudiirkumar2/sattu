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
              Welcome to Lumière Candles, where passion meets craftsmanship. Founded in 2020, 
              we set out with a simple mission: to create candles that transform spaces and 
              elevate everyday moments.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">Our Philosophy</h2>
            <p className="text-muted-foreground">
              We believe that a candle is more than just a source of light and fragrance. 
              It's a ritual, a moment of pause in our busy lives, and a way to create 
              atmosphere and comfort in our homes.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">Quality & Sustainability</h2>
            <p className="text-muted-foreground">
              Each candle is hand-poured using 100% natural soy wax, premium essential oils, 
              and cotton wicks. We're committed to sustainability, using recyclable packaging 
              and ensuring our production process minimizes environmental impact.
            </p>

            <h2 className="text-3xl font-serif font-semibold mt-12 mb-4">The Process</h2>
            <p className="text-muted-foreground">
              Every Lumière candle is crafted in small batches to ensure the highest quality. 
              From selecting the finest ingredients to carefully monitoring each pour, we take 
              pride in every step of the creation process. Our dedication to excellence means 
              you receive a product that's not just beautiful, but burns cleanly and evenly 
              for hours of enjoyment.
            </p>

            <div className="bg-muted p-8 rounded-lg mt-12">
              <h3 className="text-2xl font-serif font-semibold mb-4">Our Commitment</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• 100% natural ingredients</li>
                <li>• Eco-friendly packaging</li>
                <li>• Hand-poured in small batches</li>
                <li>• Cruelty-free and vegan</li>
                <li>• Supporting local artisans</li>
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