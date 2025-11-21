import { Product } from "@/types/product";
import vanillaImage from "@/assets/candle-vanilla.jpg";
import lavenderImage from "@/assets/candle-lavender.jpg";
import sandalwoodImage from "@/assets/candle-sandalwood.jpg";
import citrusImage from "@/assets/candle-citrus.jpg";
import roseImage from "@/assets/candle-rose.jpg";
import eucalyptusImage from "@/assets/candle-eucalyptus.jpg";

export const products: Product[] = [
  {
    id: "1",
    name: "Vanilla Dream",
    price: 32,
    image: vanillaImage,
    description: "A warm and comforting blend of Madagascar vanilla with hints of caramel and cream. Perfect for creating a cozy atmosphere.",
    category: "Classic",
    burnTime: "50-60 hours",
    weight: "8 oz",
    scent: "Vanilla, Caramel, Cream"
  },
  {
    id: "2",
    name: "Lavender Fields",
    price: 34,
    image: lavenderImage,
    description: "Calming French lavender with notes of chamomile and soft musk. Ideal for relaxation and peaceful evenings.",
    category: "Floral",
    burnTime: "50-60 hours",
    weight: "8 oz",
    scent: "Lavender, Chamomile, Musk"
  },
  {
    id: "3",
    name: "Sandalwood Serenity",
    price: 36,
    image: sandalwoodImage,
    description: "Rich sandalwood paired with cedarwood and vanilla. A sophisticated scent for any space.",
    category: "Woody",
    burnTime: "55-65 hours",
    weight: "8 oz",
    scent: "Sandalwood, Cedar, Vanilla"
  },
  {
    id: "4",
    name: "Citrus Burst",
    price: 30,
    image: citrusImage,
    description: "Vibrant blend of orange, lemon, and grapefruit with a hint of mint. Energizing and refreshing.",
    category: "Fresh",
    burnTime: "45-55 hours",
    weight: "8 oz",
    scent: "Orange, Lemon, Grapefruit"
  },
  {
    id: "5",
    name: "Rose Garden",
    price: 38,
    image: roseImage,
    description: "Delicate rose petals with peony and white tea. Romantic and elegant fragrance.",
    category: "Floral",
    burnTime: "50-60 hours",
    weight: "8 oz",
    scent: "Rose, Peony, White Tea"
  },
  {
    id: "6",
    name: "Eucalyptus Mint",
    price: 32,
    image: eucalyptusImage,
    description: "Refreshing eucalyptus with spearmint and sage. Perfect for clarity and focus.",
    category: "Fresh",
    burnTime: "50-60 hours",
    weight: "8 oz",
    scent: "Eucalyptus, Spearmint, Sage"
  }
];