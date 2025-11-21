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

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      </Link>
      <CardContent className="p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-xl mb-2 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-muted-foreground mb-4">{product.scent}</p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-medium">${product.price}</span>
          {isInCart ? (
            <div className="flex items-center border border-border rounded-md">
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(product.id, cartItem.quantity - 1);
                }}
                className="rounded-none h-8 px-3"
              >
                -
              </Button>
              <span className="px-3 text-sm font-medium">{cartItem.quantity}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.preventDefault();
                  updateQuantity(product.id, cartItem.quantity + 1);
                }}
                className="rounded-none h-8 px-3"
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
            >
              Add to Cart
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};