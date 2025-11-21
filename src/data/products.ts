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
    discount: 10,
    images: [vanillaImage, vanillaImage, vanillaImage],
    image: vanillaImage,
    description: "A warm and comforting blend of Madagascar vanilla with hints of caramel and cream. Perfect for creating a cozy atmosphere.",
    category: "Classic,Floral",
    burnTime: "50-60 hours",
    weight: 226,
    scent: "Vanilla, Caramel, Cream",
    color: "#F4E8D8"
  },
  {
    id: "2",
    name: "Lavender Fields",
    price: 34,
    discount: 15,
    images: [lavenderImage, lavenderImage, lavenderImage],
    image: lavenderImage,
    description: "Calming French lavender with notes of chamomile and soft musk. Ideal for relaxation and peaceful evenings.",
    category: "Floral,Fresh",
    burnTime: "50-60 hours",
    weight: 226,
    scent: "Lavender, Chamomile, Musk",
    color: "#E6E6FA"
  },
  {
    id: "3",
    name: "Sandalwood Serenity",
    price: 36,
    discount: 0,
    images: [sandalwoodImage, sandalwoodImage, sandalwoodImage],
    image: sandalwoodImage,
    description: "Rich sandalwood paired with cedarwood and vanilla. A sophisticated scent for any space.",
    category: "Woody,Classic",
    burnTime: "55-65 hours",
    weight: 226,
    scent: "Sandalwood, Cedar, Vanilla",
    color: "#D2B48C"
  }
];