import { Link } from "react-router-dom";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart, items, updateQuantity } = useCart();
  
  const cartItem = items.find((item) => item.id === product.id);
  const isInCart = !!cartItem;
  
  // Use first image from images array or fallback to image property
  const displayImage = product.images?.[0] || product.image || "";
  
  // Calculate discounted price
  const hasDiscount = product.discount && product.discount > 0;
  const originalPrice = product.price;
  const discountedPrice = hasDiscount 
    ? originalPrice - (originalPrice * product.discount!) / 100 
    : originalPrice;

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden relative">
          <img
            src={displayImage}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              {product.discount}% OFF
            </div>
          )}
        </div>
      </Link>
      <CardContent className="p-4 sm:p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-base sm:text-xl mb-1 sm:mb-2 group-hover:text-accent transition-colors truncate">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-1">{product.scent}</p>
        <div className="flex flex-col gap-2 sm:gap-3">
          <div className="flex items-center gap-2">
            <span className="text-base sm:text-lg font-medium">₹{discountedPrice.toFixed(2)}</span>
            {hasDiscount && (
              <span className="text-xs sm:text-sm text-muted-foreground line-through">
                ₹{originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          {isInCart ? (
            <div className="flex items-center justify-center border border-border rounded-md h-9 sm:h-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(product.id, cartItem.quantity - 1);
                }}
                className="rounded-none h-full px-2 sm:px-3 hover:bg-accent/10"
              >
                -
              </Button>
              <span className="px-3 sm:px-4 text-sm font-medium min-w-[2rem] text-center">{cartItem.quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(product.id, cartItem.quantity + 1);
                }}
                className="rounded-none h-full px-2 sm:px-3 hover:bg-accent/10"
              >
                +
              </Button>
            </div>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className="w-full h-9 sm:h-10 text-xs sm:text-sm"
            >
              Add to Cart
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};