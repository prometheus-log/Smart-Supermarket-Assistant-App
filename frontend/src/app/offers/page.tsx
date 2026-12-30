
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { offers, getDiscountedPrice } from "@/data/offers";
import { addToBasket } from "@/lib/basket-store";

export default function OffersPage() {
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const activeOffers = offers.filter(
  (offer) => offer.isActive
);

  const filteredOffers = activeOffers.filter((offer) => {
    const product = products.find(
      (item) => item.id === offer.productId
    );

    return (
      product &&
      (product.name.toLowerCase().includes(search.toLowerCase()) ||
        offer.title.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase()))
    );
  });

  function handleAddToBasket(productId: number) {
    const product = products.find((item) => item.id === productId);

    if (!product || product.stock === "out_of_stock") return;

    addToBasket(product);
    setToast(`${product.name} added to your basket!`);

    window.setTimeout(() => setToast(""), 2500);
  }

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#24352A]">
      {/* HEADER */}
      <header className="border-b border-[#E8E8DE] bg-white/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link
            href="/"
            className="text-2xl font-bold tracking-tight text-[#214B35]"
          >
            fresh<span className="text-[#A3B58B]">mart.</span>
          </Link>

          <Link
            href="/basket"
            className="rounded-full bg-[#214B35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#173725]"
          >
            🛒 View basket
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        {/* INTRO */}
        <Link
          href="/"
          className="text-sm font-medium text-[#66816e] hover:underline"
        >
          ← Back to home
        </Link>

        <section className="mt-9 rounded-[2rem] bg-[#E8EDDF] px-7 py-12 md:px-12 md:py-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
            Good things cost a little less
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight text-[#214B35] md:text-6xl">
            Offers & Deals.
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#718078] md:text-base">
            Discover special savings on your everyday favourites.
            Fresh picks, thoughtful prices and more reasons to smile.
          </p>

          <p className="mt-7 inline-flex rounded-full bg-white/80 px-5 py-3 text-sm font-semibold text-[#46634D]">
            ✦ {activeOffers.length} active offers available
          </p>
        </section>

        {/* SEARCH */}
        <section className="mt-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
                Specially selected
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#214B35]">
                Shop the savings.
              </h2>
              <p className="mt-2 text-sm text-[#849083]">
                Find your favourite products at special prices.
              </p>
            </div>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search offers or products..."
              className="w-full rounded-full border border-[#E4E5DA] bg-white px-6 py-3 text-sm outline-none transition focus:border-[#78936D] sm:max-w-sm"
            />
          </div>
        </section>

        {/* OFFER CARDS */}
        <section className="mt-9">
          {filteredOffers.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredOffers.map((offer) => {
                const product = products.find(
                  (item) => item.id === offer.productId
                );

                if (!product) return null;

                const discountedPrice = getDiscountedPrice(
                  product.price,
                  offer.discountPercentage
                );

                return (
                  <article
                    key={offer.id}
                    className="group overflow-hidden rounded-3xl border border-[#EBEBE2] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#344637]/5"
                  >
                    <div className="relative h-56 overflow-hidden bg-[#F2F4EC]">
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

                    <div className="p-6">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#84927C]">
                        {offer.title}
                      </p>

                      <h3 className="mt-2 text-xl font-semibold text-[#214B35]">
                        {product.name}
                      </h3>

                      <p className="mt-2 text-sm text-[#849083]">
                        {offer.description}
                      </p>

                      <div className="mt-5 flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-bold text-[#214B35]">
                            ₹{discountedPrice.toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-400 line-through">
                            ₹{product.price.toFixed(2)}
                          </p>
                        </div>

                        <span className="rounded-lg bg-[#EAF0E6] px-3 py-2 text-xs font-semibold text-[#46634D]">
                          Save ₹{(product.price - discountedPrice).toFixed(2)}
                        </span>
                      </div>

                      <p className="mt-4 text-xs text-[#849083]">
                        Valid until{" "}
                        {new Date(offer.validUntil).toLocaleDateString(
                          "en-IN",
                          {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          }
                        )}
                      </p>

                      <div className="mt-6 grid grid-cols-2 gap-3">
                        <Link
                          href={`/products/${product.id}`}
                          className="rounded-full border border-[#214B35] px-3 py-3 text-center text-xs font-semibold text-[#214B35] transition hover:bg-[#F0F4EC]"
                        >
                          View product
                        </Link>

                        <button
                          type="button"
                          onClick={() => handleAddToBasket(product.id)}
                          disabled={product.stock === "out_of_stock"}
                          className="rounded-full bg-[#214B35] px-3 py-3 text-xs font-semibold text-white transition hover:bg-[#173725] disabled:cursor-not-allowed disabled:bg-gray-300"
                        >
                          {product.stock === "out_of_stock"
                            ? "Unavailable"
                            : "Add to basket"}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-[#E9E9DF] bg-white px-6 py-16 text-center">
              <p className="text-4xl">🔎</p>
              <h3 className="mt-4 text-xl font-semibold text-[#214B35]">
                No offers found
              </h3>
              <p className="mt-2 text-sm text-[#849083]">
                Try another search to discover available deals.
              </p>
              <button
                type="button"
                onClick={() => setSearch("")}
                className="mt-5 text-sm font-semibold text-[#214B35] underline underline-offset-4"
              >
                Clear search
              </button>
            </div>
          )}
        </section>

        {/* FOOTER CTA */}
        <section className="mt-16 rounded-3xl bg-[#214B35] px-7 py-12 text-center text-white">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Found your favourites?
          </h2>
          <p className="mt-3 text-sm text-white/70">
            Continue exploring our everyday essentials.
          </p>
          <Link
            href="/"
            className="mt-7 inline-block rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#214B35] transition hover:bg-[#E8EDDF]"
          >
            Explore catalogue →
          </Link>
        </section>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-xl bg-[#214B35] px-6 py-4 text-sm font-semibold text-white shadow-xl"
        >
          ✓ {toast}
        </div>
      )}
    </main>
  );
}
