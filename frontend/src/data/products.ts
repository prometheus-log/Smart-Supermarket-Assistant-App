
export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  stock: StockStatus;
  stockUpdatedAt: string;
  description: string;
  aisleCode: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Royal Gala Apples",
    category: "Fruits",
    price: 120,
    unit: "1 kg",
    image: "/images/products/apple.jpg",
    stock: "in_stock",
    stockUpdatedAt: "2026-12-30T10:00:00+05:30",
    description: "Crisp, naturally sweet apples, perfect for snacking and everyday meals.",
    aisleCode: "A1",
  },
  {
    id: 2,
    name: "Fresh Bananas",
    category: "Fruits",
    price: 60,
    unit: "1 dozen",
    image: "/images/products/banana.jpg",
    stock: "low_stock",
    stockUpdatedAt: "2026-12-28T09:00:00+05:30",
    description: "Fresh and naturally sweet bananas, ideal for breakfast and smoothies.",
    aisleCode: "A1",
  },
  {
    id: 3,
    name: "Farm Fresh Milk",
    category: "Dairy",
    price: 32,
    unit: "500 ml",
    image: "/images/products/milk.jpg",
    stock: "in_stock",
    stockUpdatedAt: "2026-12-30T12:00:00+05:30",
    description: "Everyday dairy essential for tea, coffee, cereal and more.",
    aisleCode: "A2",
  },
  {
    id: 4,
    name: "Artisan Brown Bread",
    category: "Bakery",
    price: 45,
    unit: "1 pack",
    image: "/images/products/bread.jpg",
    stock: "out_of_stock",
    stockUpdatedAt: "2026-12-28T08:00:00+05:30",
    description: "Soft brown bread for sandwiches, toast and quick meals.",
    aisleCode: "A3",
  },
  {
    id: 5,
    name: "Organic Tomatoes",
    category: "Vegetables",
    price: 40,
    unit: "1 kg",
    image: "/images/products/tomato.jpg",
    stock: "in_stock",
    stockUpdatedAt: "2026-12-30T11:00:00+05:30",
    description: "Fresh tomatoes for salads, curries and everyday cooking.",
    aisleCode: "A1",
  },
  {
    id: 6,
    name: "Creamy Cheese",
    category: "Dairy",
    price: 110,
    unit: "200 g",
    image: "/images/products/cheese.jpg",
    stock: "low_stock",
    stockUpdatedAt: "2026-12-29T08:00:00+05:30",
    description: "Creamy cheese for sandwiches, snacks and your favourite recipes.",
    aisleCode: "A2",
  },
  {
    id: 7,
    name: "Fresh Carrots",
    category: "Vegetables",
    price: 50,
    unit: "1 kg",
    image: "/images/products/carrots.jpg",
    stock: "in_stock",
    stockUpdatedAt: "2026-12-30T09:00:00+05:30",
    description: "Fresh, crunchy carrots for salads, cooking and healthy snacks.",
    aisleCode: "A1",
  },
  {
    id: 8,
    name: "Butter Croissants",
    category: "Bakery",
    price: 90,
    unit: "2 pieces",
    image: "/images/products/croissants.jpg",
    stock: "in_stock",
    stockUpdatedAt: "2026-12-28T10:00:00+05:30",
    description: "Flaky, buttery croissants for a delightful breakfast or snack.",
    aisleCode: "A3",
  },
];

export function getStockLabel(stock: StockStatus) {
  switch (stock) {
    case "in_stock":
      return "In stock";
    case "low_stock":
      return "Low stock";
    case "out_of_stock":
      return "Out of stock";
  }
}
