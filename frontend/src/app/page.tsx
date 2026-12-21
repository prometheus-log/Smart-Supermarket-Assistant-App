
"use client";

import { useState } from "react";
import Image from "next/image";

type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  stock: StockStatus;
};

const products: Product[] = [
  { id: 1, name: "Royal Gala Apples", category: "Fruits", price: 120, unit: "1 kg", image: "/images/products/apple.jpg", stock: "in_stock" },
  { id: 2, name: "Fresh Bananas", category: "Fruits", price: 60, unit: "1 dozen", image: "/images/products/banana.jpg", stock: "low_stock" },
  { id: 3, name: "Farm Fresh Milk", category: "Dairy", price: 32, unit: "500 ml", image: "/images/products/milk.jpg", stock: "in_stock" },
  { id: 4, name: "Artisan Brown Bread", category: "Bakery", price: 45, unit: "1 pack", image: "/images/products/bread.jpg", stock: "out_of_stock" },
  { id: 5, name: "Organic Tomatoes", category: "Vegetables", price: 40, unit: "1 kg", image: "/images/products/tomato.jpg", stock: "in_stock" },
  { id: 6, name: "Creamy Cheese", category: "Dairy", price: 110, unit: "200 g", image: "/images/products/cheese.jpg", stock: "low_stock" },
  { id: 7, name: "Fresh Carrots", category: "Vegetables", price: 50, unit: "1 kg", image: "/images/products/carrots.jpg", stock: "in_stock" },
  { id: 8, name: "Butter Croissants", category: "Bakery", price: 90, unit: "2 pieces", image: "/images/products/croissants.jpg", stock: "in_stock" },
];

const categories = [
  { name: "All", emoji: "✦" },
  { name: "Fruits", emoji: "🍓" },
  { name: "Vegetables", emoji: "🥬" },
  { name: "Dairy", emoji: "🥛" },
  { name: "Bakery", emoji: "🥖" },
];

function getStockLabel(stock: StockStatus) {
  switch (stock) {
    case "in_stock":
      return "In stock";
    case "low_stock":
      return "Low stock";
    case "out_of_stock":
      return "Out of stock";
  }
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [basketCount, setBasketCount] = useState(0);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#24352A]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-20 border-b border-[#E8E8DE] bg-[#F8F7F2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="text-2xl font-bold tracking-tight text-[#214B35]">
            fresh<span className="text-[#A3B58B]">mart.</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#687568] md:flex">
            <a href="#home" className="hover:text-[#214B35]">Home</a>
            <a href="#categories" className="hover:text-[#214B35]">Categories</a>
            <a href="#products" className="hover:text-[#214B35]">Shop</a>
          </nav>

          <button
            onClick={() =>
              document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })
            }
            className="rounded-full bg-[#214B35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173725]"
          >
            🛒 Basket ({basketCount})
          </button>
        </div>
      </header>

      {/* HERO */}
      
<section id="home" className="mx-auto max-w-7xl px-6 pt-10 pb-12">
  <div className="relative grid min-h-[440px] overflow-hidden rounded-[2rem] bg-[#E8EDDF] md:grid-cols-2">

    {/* LEFT SIDE: TEXT */}
    <div className="relative z-10 flex flex-col justify-center px-8 py-14 md:px-12 lg:px-16">
      <p className="mb-5 text-xs font-bold uppercase tracking-[0.25em] text-[#66815D]">
        A fresher way to shop
      </p>

      <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#214B35] md:text-5xl lg:text-6xl">
        Good food.
        <br />
        Better living.
      </h1>

      <p className="mt-6 max-w-md text-base leading-7 text-[#667565]">
        Discover everyday essentials, fresh produce and little things
        that make life taste better.
      </p>

      <button
        onClick={() =>
          document.getElementById("products")?.scrollIntoView({
            behavior: "smooth",
          })
        }
        className="mt-8 w-fit rounded-full bg-[#214B35] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#214B35]/15 transition hover:-translate-y-1 hover:bg-[#173725]"
      >
        Explore products <span className="ml-2">→</span>
      </button>
    </div>

    {/* RIGHT SIDE: IMAGE */}
    <div className="relative min-h-[280px] md:min-h-full">
      <Image
        src="/images/banners/mainpic.jpg"
        alt="Fresh seasonal fruits and vegetables"
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-center"
        priority
      />
    </div>

  </div>
</section>


      {/* CATEGORIES */}
      <section id="categories" className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
            Browse by category
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#214B35]">
            What are you craving?
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => {
                setSelectedCategory(category.name);
                document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`rounded-2xl border p-5 text-left transition duration-200 hover:-translate-y-1 ${
                selectedCategory === category.name
                  ? "border-[#214B35] bg-[#214B35] text-white shadow-lg shadow-[#214B35]/10"
                  : "border-[#E9E9DF] bg-white text-[#344637] hover:border-[#B7C8AA]"
              }`}
            >
              <span className="text-3xl">{category.emoji}</span>
              <p className="mt-4 text-sm font-semibold">{category.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
              Handpicked for you
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#214B35]">
              Everyday favourites.
            </h2>
            <p className="mt-2 text-sm text-[#849083]">
              Little essentials, big happiness.
            </p>
          </div>

          <div className="w-full md:max-w-sm">
            <input
              type="text"
              placeholder="Search your favourites..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-full border border-[#E4E5DA] bg-white px-6 py-3 text-sm outline-none transition placeholder:text-[#A1AA9D] focus:border-[#78936D] focus:ring-2 focus:ring-[#78936D]/10"
            />
          </div>
        </div>

        <div className="mb-7 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                selectedCategory === category.name
                  ? "bg-[#214B35] text-white"
                  : "border border-[#E4E5DA] bg-white text-[#697668] hover:border-[#78936D]"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-medium text-[#697668]">
            {filteredProducts.length} products
          </p>
          <p className="text-xs text-[#9AA397]">Thoughtfully selected for everyday living</p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#E9E9DF] bg-white px-6 py-16 text-center">
            <p className="text-4xl">🔎</p>
            <h3 className="mt-4 text-xl font-semibold text-[#214B35]">
              Nothing found just yet
            </h3>
            <p className="mt-2 text-sm text-[#849083]">
              Try another search or browse a different category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-5 text-sm font-semibold text-[#214B35] underline underline-offset-4"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-3xl border border-[#EBEBE2] bg-white p-4 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#344637]/5"
              >
                <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-[#F2F4EC] transition group-hover:bg-[#E9EFE1]">
                  <Image
                  src={product.image}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#73806D]">
                    {product.category}
                  </span>
                </div>

                <div className="px-1 pt-5">
                  <h3 className="text-base font-semibold text-[#2E4233]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#9AA397]">{product.unit}</p>

                  <p
                    className={`mt-4 text-xs font-semibold ${
                      product.stock === "in_stock"
                        ? "text-[#56805B]"
                        : product.stock === "low_stock"
                          ? "text-[#B17C32]"
                          : "text-[#B45E56]"
                    }`}
                  >
                    <span className="mr-1">●</span>
                    {getStockLabel(product.stock)}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0F0E9] pt-4">
                    <p className="text-lg font-bold text-[#214B35]">
                      ₹{product.price}
                    </p>
                    <button
                      onClick={() => setBasketCount((count) => count + 1)}
                      disabled={product.stock === "out_of_stock"}
                      className="rounded-full bg-[#214B35] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#173725] disabled:cursor-not-allowed disabled:bg-[#D8DDD5]"
                    >
                      {product.stock === "out_of_stock" ? "Unavailable" : "Add +"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* FOOTER */}
      <footer className="mt-10 bg-[#1D3B2A] px-6 py-10 text-center text-white">
        <p className="text-2xl font-bold tracking-tight">
          fresh<span className="text-[#AFC39D]">mart.</span>
        </p>
        <p className="mt-3 text-sm text-[#D1DDCC]">
          A little fresher. A little happier. Every day.
        </p>
        <p className="mt-6 text-xs text-[#AFC0AC]">
          © 2026 FreshMart. Smart shopping starts here.
        </p>
      </footer>
    </main>
  );
}
