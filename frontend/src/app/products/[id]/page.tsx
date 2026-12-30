
"use client";

import { aisles } from "@/data/aisles";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products, getStockLabel } from "@/data/products";
import { addToBasket } from "@/lib/basket-store";
import {
  getActiveOffer,
  getDiscountedPrice,
} from "@/data/offers";

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = Number(params.id);

  const product = products.find((item) => item.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [toastMessage, setToastMessage] = useState("");
  const [stockIsStale, setStockIsStale] = useState(false);

useEffect(() => {
  if (!product) return;

  const timer = setTimeout(() => {
    const updatedAt = new Date(product.stockUpdatedAt).getTime();
    const twentyFourHours = 24 * 60 * 60 * 1000;

    setStockIsStale(Date.now() - updatedAt > twentyFourHours);
  }, 0);

  return () => clearTimeout(timer);
}, [product]);
  
  if (!product) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F7F2] px-6 text-center">
        <p className="text-5xl">🔎</p>
        <h1 className="mt-5 text-2xl font-semibold text-[#214B35]">
          Product not found
        </h1>
        <p className="mt-2 text-sm text-[#849083]">
          This product may no longer be available.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-[#214B35] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to shopping
        </Link>
      </main>
    );
  }

  const isAvailable = product.stock !== "out_of_stock";
  const offer = getActiveOffer(product.id);

const discountedPrice = offer
  ? getDiscountedPrice(product.price, offer.discountPercentage)
  : product.price;

  const productAisle = aisles.find(
  (aisle) => aisle.code === product.aisleCode
  );

  return (
    <main className="min-h-screen bg-[#F8F7F2] text-[#24352A]">
      <header className="border-b border-[#E8E8DE] bg-white/80 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-[#214B35]">
            fresh<span className="text-[#A3B58B]">mart.</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-semibold text-[#687568] hover:text-[#214B35]"
          >
            ← Back to shopping
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#E8EDDF]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="py-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
              {product.category}
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#214B35] md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm text-[#849083]">
              {product.unit}
            </p>

            <div className="mt-7">
  <p className="text-3xl font-bold text-[#214B35]">
    ₹{discountedPrice.toFixed(2)}
  </p>

  {offer && (
    <div className="mt-2 flex items-center gap-3">
      <span className="text-sm text-gray-400 line-through">
        ₹{product.price.toFixed(2)}
      </span>

      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
        {offer.discountPercentage}% OFF
      </span>
    </div>
  )}
</div>

            <p className="mt-7 leading-7 text-[#687568]">
              {product.description}
            </p>

            <div
              className={`mt-7 inline-flex rounded-full px-4 py-2 text-xs font-semibold ${
                product.stock === "in_stock"
                  ? "bg-[#E6F0E4] text-[#56805B]"
                  : product.stock === "low_stock"
                    ? "bg-[#F8EEDB] text-[#A8752D]"
                    : "bg-[#F8E5E2] text-[#B45E56]"
              }`}
            >
              ● {getStockLabel(product.stock)}
            </div>
            <div className="mt-3 text-sm">
  {stockIsStale ? (
    <p className="font-medium text-amber-700">
      ⚠️ Stock information may be outdated.
    </p>
  ) : (
    <p className="font-medium text-green-700">
      ✓ Stock information recently updated.
    </p>
  )}

  <p className="mt-1 text-xs text-[#849083]">
    Last updated:{" "}
    {new Date(product.stockUpdatedAt).toLocaleString("en-IN")}
  </p>
</div>

            {productAisle && (
              <div className="mt-5 rounded-2xl border border-[#DDE3D7] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#84927C]">
                  Find in store
                </p>
                
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-[#214B35]">
                      {productAisle.name}
                      </h3>
                      <p className="mt-1 text-sm text-[#849083]">
                        Located in aisle {productAisle.code}
                      </p>
                      </div>
                      
                      <Link
                      href={`/aisles?aisle=${productAisle.code}`}
                      className="shrink-0 rounded-full bg-[#214B35] px-5 py-3 text-xs font-semibold text-white hover:bg-[#173725]"
                      >
                        View aisle →
                        </Link>
                      </div>
                    </div>
                  )}

            {isAvailable && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center rounded-full border border-[#DDE3D7] bg-white">
                  <button
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    className="px-5 py-3 text-lg"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span className="min-w-8 text-center text-sm font-semibold">
                    {quantity}
                  </span>

                  <button
                    onClick={() => setQuantity((current) => current + 1)}
                    className="px-5 py-3 text-lg"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
  addToBasket(product, quantity);
  setToastMessage(`${quantity} × ${product.name} added to basket!`);

  setTimeout(() => {
    setToastMessage("");
  }, 2500);
}}
                  className="rounded-full bg-[#214B35] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#173725]"
                >
                  Add to basket · ₹{(discountedPrice * quantity).toFixed(2)}
                </button>
              </div>
            )}


            <p className="mt-8 border-t border-[#E8E8DE] pt-6 text-xs leading-6 text-[#9AA397]">
              FreshMart · Smart shopping starts here.
            </p>
          </div>
        </div>
      </section>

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
