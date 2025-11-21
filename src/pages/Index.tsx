import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { products as fallbackProducts } from "@/data/products";
import { Product } from "@/types/product";
import { fetchProducts } from "@/services/api";
import heroImage from "@/assets/hero-candles.jpg";

const Index = () => {
  const [products, setProducts] = useState<Product[]>(fallbackProducts);
  
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts();
        if (fetchedProducts.length > 0) {
          setProducts(fetchedProducts);
        }
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    };
    
    loadProducts();
  }, []);
  
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 to-background/40" />
          </div>
          
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-balance">
              Experience Pure Saffron
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto text-balance">
              Premium saffron sourced from the world's finest organic farms
            </p>
            <Link to="/products">
              <Button size="lg" className="text-lg px-8">
                Shop Collection
              </Button>
            </Link>
          </div>
        </section>

        {/* Featured Products */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif font-bold mb-4">Featured Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our premium saffron selection, carefully sourced to elevate your wellness and cuisine
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/products">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="bg-muted py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-3">Pure & Organic</h3>
                <p className="text-muted-foreground">
                  100% organic saffron, free from additives and artificial coloring
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-3">Lab Tested</h3>
                <p className="text-muted-foreground">
                  Each batch is rigorously tested for quality, purity, and potency
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-3">Hand Harvested</h3>
                <p className="text-muted-foreground">
                  Carefully picked and processed by skilled artisans
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;