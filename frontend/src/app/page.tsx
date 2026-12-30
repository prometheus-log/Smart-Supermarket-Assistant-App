
"use client";

import Link from "next/link";
import { useState } from "react";
import { addToBasket, useBasket } from "@/lib/basket-store";
import Image from "next/image";
import { products, getStockLabel } from "@/data/products";
import { useRouter } from "next/navigation";
import {
  getActiveOffer,
  getDiscountedPrice,
} from "@/data/offers";

const categories = [
  { name: "All", emoji: "✦" },
  { name: "Fruits", emoji: "🍓" },
  { name: "Vegetables", emoji: "🥬" },
  { name: "Dairy", emoji: "🥛" },
  { name: "Bakery", emoji: "🥖" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [toastMessage, setToastMessage] = useState("");
  const basket = useBasket();
  const router = useRouter();

const basketCount = basket.reduce(
  (total, item) => total + item.quantity,
  0
);

  const filteredProducts = products.filter((product) => {
  const searchTerm = search.trim().toLowerCase();

  const matchesSearch =
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm);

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
          <Link href="/" className="text-2xl font-bold tracking-tight text-[#214B35]">
          fresh<span className="text-[#A3B58B]">mart.</span>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#687568] md:flex">
            <a href="#home" className="hover:text-[#214B35]">Home</a>
            <a href="#categories" className="hover:text-[#214B35]">Categories</a>
            <Link href="/offers" className="hover:text-[#214B35]">
            Offer
            </Link>
            <a href="#products" className="hover:text-[#214B35]">Shop</a>
            <Link href="/aisles" className="hover:text-[#214B35]">
  Find Aisles
</Link>
<Link href="/shopping-list" className="hover:text-[#214B35]">
  My Lists
</Link>
          </nav>

          <button
            onClick={() => router.push("/basket")}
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


      {/* OFFERS & DEALS */}
      <section
        id="offers"
        className="mx-auto max-w-7xl px-6 py-14"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
              A little extra happiness
            </p>

            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#214B35]">
              Offers & Deals.
            </h2>

            <p className="mt-2 text-sm text-[#849083]">
              Fresh picks, sweeter prices. Shop your favourites for less.
            </p>
          </div>

          <Link
            href="#products"
            className="text-sm font-semibold text-[#214B35] underline underline-offset-4 hover:text-[#66815D]"
          >
            Explore all products →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products
            .filter((product) => getActiveOffer(product.id))
            .map((product) => {
              const offer = getActiveOffer(product.id);

              if (!offer) return null;

              const discountedPrice = getDiscountedPrice(
                product.price,
                offer.discountPercentage
              );

              return (
                <article
                  key={product.id}
                  className="group overflow-hidden rounded-3xl border border-[#EBEBE2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#344637]/5"
                >
                  <div className="relative h-52 overflow-hidden bg-[#F2F4EC]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition duration-300 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-[#D9534F] px-4 py-2 text-xs font-bold text-white shadow-sm">
                      {offer.discountPercentage}% OFF
                    </span>
                  </div>

                  <div className="p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#84927C]">
                      {offer.title}
                    </p>

                    <h3 className="mt-2 text-lg font-semibold text-[#214B35]">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-sm text-[#849083]">
                      {offer.description}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xl font-bold text-[#214B35]">
                          ₹{discountedPrice.toFixed(2)}
                        </p>

                        <p className="text-sm text-gray-400 line-through">
                          ₹{product.price.toFixed(2)}
                        </p>
                      </div>

                      <Link
                        href={`/products/${product.id}`}
                        className="rounded-full bg-[#214B35] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#173725]"
                      >
                        Grab offer →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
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

          <div className="relative w-full md:max-w-sm">
  <input
    type="search"
    placeholder="Search products or categories..."
    value={search}
    onChange={(event) => setSearch(event.target.value)}
    className="w-full rounded-full border border-[#E4E5DA] bg-white px-6 py-3 pr-12 text-sm outline-none transition placeholder:text-[#A1AA9D] focus:border-[#78936D] focus:ring-2 focus:ring-[#78936D]/10"
  />

  {search && (
    <button
      type="button"
      onClick={() => setSearch("")}
      aria-label="Clear search"
      className="absolute right-5 top-1/2 -translate-y-1/2 text-lg text-[#849083] hover:text-[#214B35]"
    >
      ×
    </button>
  )}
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
            {filteredProducts.map((product) => {
  const offer = getActiveOffer(product.id);

  const discountedPrice = offer
    ? getDiscountedPrice(product.price, offer.discountPercentage)
    : product.price;

  return (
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

                  <Link
                  href={`/products/${product.id}`}
                  className="mt-3 inline-block text-xs font-semibold text-[#214B35] underline underline-offset-4 hover:text-[#66815D]"
                  >
                    View details →
                  </Link>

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
                    <div>
  {offer ? (
    <>
      <p className="text-lg font-bold text-[#214B35]">
        ₹{discountedPrice.toFixed(2)}
      </p>
      <p className="text-xs text-gray-400 line-through">
        ₹{product.price.toFixed(2)}
      </p>
      <span className="mt-1 inline-block rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
        {offer.discountPercentage}% OFF
      </span>
    </>
  ) : (
    <p className="text-lg font-bold text-[#214B35]">
      ₹{product.price}
    </p>
  )}
</div>
                    <button
                      onClick={() => {
  addToBasket(product);
  setToastMessage(`${product.name} added to basket!`);

  setTimeout(() => {
    setToastMessage("");
  }, 2500);
}}
                      disabled={product.stock === "out_of_stock"}
                      className="rounded-full bg-[#214B35] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#173725] disabled:cursor-not-allowed disabled:bg-[#D8DDD5]"
                    >
                      {product.stock === "out_of_stock" ? "Unavailable" : "Add +"}
                    </button>
                  </div>
                </div>
              </article>
              );
})}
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

      {toastMessage && (
  <div
    role="status"
    className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-[#214B35] px-6 py-4 text-sm font-semibold text-white shadow-xl"
  >
    <span className="text-lg">✓</span>
    {toastMessage}
  </div>
)}
    </main>
  );
}
