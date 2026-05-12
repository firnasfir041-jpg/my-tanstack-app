import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";
import p4 from "@/assets/product-4.jpg";

export type Product = {
  id: string;
  name: string;
  collection: string;
  price: number;
  image: string;
  fabric: string;
  description: string;
};

export const products: Product[] = [
  { id: "rose-zari", name: "Rose Zari Saree", collection: "Heritage", price: 84500, image: p1, fabric: "Hand-loomed mulberry silk with 24k gold zari", description: "An ode to Banarasi craftsmanship — woven over forty days by master artisans in Varanasi." },
  { id: "champagne-reverie", name: "Champagne Reverie Gown", collection: "Soirée", price: 132000, image: p2, fabric: "French sequin tulle on silk georgette", description: "A sculpted silhouette finished with thousands of hand-applied micro-sequins." },
  { id: "ivory-vignette", name: "Ivory Vignette Anarkali", collection: "Daylight", price: 96000, image: p3, fabric: "Chanderi silk with thread embroidery", description: "Whisper-light layers embroidered with botanical motifs in tonal ivory and rose." },
  { id: "noir-aria", name: "Noir Aria Drape", collection: "Soirée", price: 118000, image: p4, fabric: "Italian velvet with crystal trims", description: "A modern drape that holds the room — velvet, crystal, and architectural lines." },
];
