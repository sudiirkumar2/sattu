import { Product } from "@/types/product";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

/**
 * Fetches all products from the MongoDB backend
 * @returns Promise<Product[]> Array of products
 */
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Transform MongoDB documents to match Product interface
    return data.map((product: any) => ({
      id: product._id || product.id,
      name: product.name,
      price: product.price,
      discount: product.discount || 0,
      images: product.images || [product.image],
      image: product.images?.[0] || product.image, // Backward compatibility
      description: product.description,
      category: product.category,
      burnTime: product.burnTime,
      weight: product.weight,
      scent: product.scent,
      color: product.color,
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    // Return empty array on error - you can also throw the error
    return [];
  }
};

/**
 * Extracts unique categories from products
 * Handles comma-separated categories in each product
 * @param products Array of products
 * @returns string[] Array of unique categories
 */
export const extractUniqueCategories = (products: Product[]): string[] => {
  const categoriesSet = new Set<string>();
  
  products.forEach((product) => {
    if (product.category) {
      // Split comma-separated categories and trim whitespace
      const categories = product.category
        .split(",")
        .map((cat) => cat.trim())
        .filter((cat) => cat.length > 0);
      
      categories.forEach((cat) => categoriesSet.add(cat));
    }
  });
  
  return Array.from(categoriesSet).sort();
};

/**
 * Filters products by category
 * Handles comma-separated categories in products
 * @param products Array of products
 * @param category Category to filter by
 * @returns Product[] Filtered products
 */
export const filterProductsByCategory = (
  products: Product[],
  category: string
): Product[] => {
  if (category === "All") {
    return products;
  }
  
  return products.filter((product) => {
    const categories = product.category
      .split(",")
      .map((cat) => cat.trim());
    return categories.includes(category);
  });
};

/**
 * Calculates the final price after discount
 * @param price Original price
 * @param discount Discount percentage (0-100)
 * @returns number Final price after discount
 */
export const calculateDiscountedPrice = (
  price: number,
  discount?: number
): number => {
  if (!discount || discount <= 0) return price;
  return price - (price * discount) / 100;
};
