import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  
  const product = products.find(p => p.id === id);
  
  // Get product images
  const productImages = product?.images || (product?.image ? [product.image] : []);
  const selectedImage = productImages[selectedImageIndex] || productImages[0];
  
  // Calculate discounted price
  const hasDiscount = product?.discount && product.discount > 0;
  const originalPrice = product?.price || 0;
  const discountedPrice = hasDiscount 
    ? originalPrice - (originalPrice * product.discount!) / 100 
    : originalPrice;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-serif mb-4">Product not found</h1>
          <Link to="/products">
            <Button>Back to Products</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <Link to="/products" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <div className="aspect-square overflow-hidden rounded-lg mb-4 relative">
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {hasDiscount && (
                <div className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-2 rounded">
                  {product.discount}% OFF
                </div>
              )}
            </div>
            
            {/* Image Thumbnails */}
            {productImages.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded border-2 transition-all ${
                      selectedImageIndex === index 
                        ? "border-accent" 
                        : "border-border hover:border-accent/50"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-4xl font-serif font-bold mb-4">{product.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <p className="text-3xl font-medium">₹{discountedPrice.toFixed(2)}</p>
              {hasDiscount && (
                <>
                  <p className="text-xl text-muted-foreground line-through">
                    ₹{originalPrice.toFixed(2)}
                  </p>
                  <span className="bg-red-100 text-red-600 text-sm font-semibold px-2 py-1 rounded">
                    Save {product.discount}%
                  </span>
                </>
              )}
            </div>
            
            <div className="mb-6">
              <h3 className="font-medium mb-2">Scent Profile</h3>
              <p className="text-muted-foreground">{product.scent}</p>
            </div>

            <div className="mb-6">
              <h3 className="font-medium mb-2">Description</h3>
              <p className="text-muted-foreground">{product.description}</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div>
                <h4 className="text-sm font-medium mb-1">Burn Time</h4>
                <p className="text-sm text-muted-foreground">{product.burnTime}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1">Weight</h4>
                <p className="text-sm text-muted-foreground">{product.weight}g</p>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-1">Category</h4>
                <p className="text-sm text-muted-foreground">{product.category}</p>
              </div>
              {product.color && (
                <div>
                  <h4 className="text-sm font-medium mb-1">Color</h4>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-6 h-6 rounded-full border border-border"
                      style={{ backgroundColor: product.color }}
                    />
                    <p className="text-sm text-muted-foreground capitalize">{product.color}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-border rounded-md">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="rounded-none"
                >
                  -
                </Button>
                <span className="px-4">{quantity}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(quantity + 1)}
                  className="rounded-none"
                >
                  +
                </Button>
              </div>
              <Button size="lg" onClick={handleAddToCart} className="flex-1">
                Add to Cart
              </Button>
            </div>

            <div className="bg-muted p-6 rounded-lg">
              <h3 className="font-medium mb-2">Product Details</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 100% natural soy wax</li>
                <li>• Premium essential oils</li>
                <li>• Cotton wick</li>
                <li>• Reusable glass container</li>
                <li>• Hand-poured in small batches</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProductDetail;