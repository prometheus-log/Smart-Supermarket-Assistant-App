
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products, getStockLabel } from "@/data/products";
import { addToBasket } from "@/lib/basket-store";
import {
  getActiveOffer,
  getDiscountedPrice,
} from "@/data/offers";

// Temporary mock barcodes.
// These will be replaced with actual backend product data later.
const mockBarcodes: Record<string, number> = {
  "8901000000001": 1,
  "8901000000002": 2,
  "8901000000003": 3,
  "8901000000004": 4,
  "8901000000005": 5,
  "8901000000006": 6,
  "8901000000007": 7,
  "8901000000008": 8,
};

export default function ScanPage() {
  const [barcode, setBarcode] = useState("");
  const [productId, setProductId] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");

  const product = products.find((item) => item.id === productId);

  function handleLookup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProductId(null);
    setError("");
    setToast("");

    const cleanedBarcode = barcode.trim();

    if (!/^\d{8,14}$/.test(cleanedBarcode)) {
      setError("Please enter a valid barcode containing 8–14 digits.");
      return;
    }

    const foundId = mockBarcodes[cleanedBarcode];

    if (!foundId) {
      setError("We couldn't find a product with this barcode. Try searching our catalogue.");
      return;
    }

    setProductId(foundId);
  }

  function handleAddToBasket() {
    if (!product || product.stock === "out_of_stock") return;

    addToBasket(product);
    setToast(`${product.name} added to your basket!`);

    window.setTimeout(() => setToast(""), 2500);
  }

  const offer = product ? getActiveOffer(product.id) : undefined;
  const displayPrice = product
    ? offer
      ? getDiscountedPrice(product.price, offer.discountPercentage)
      : product.price
    : 0;

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-12 text-[#24352A]">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#66816e] hover:underline"
        >
          ← Back to home
        </Link>

        <section className="mt-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
            Quick product lookup
          </p>

          <h1 className="mt-3 text-4xl font-semibold text-[#214B35] md:text-5xl">
            Find it instantly.
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#849083]">
            Enter a product barcode to discover its price, availability and
            location in our store.
          </p>
        </section>

        <section className="mt-10 rounded-3xl border border-[#E8E8DE] bg-white p-6 shadow-sm sm:p-9">
          <div className="text-center">
            <div className="text-5xl">▥</div>
            <h2 className="mt-4 text-xl font-semibold text-[#214B35]">
              Enter product barcode
            </h2>
            <p className="mt-2 text-sm text-[#849083]">
              Use the barcode printed on the product packaging.
            </p>
          </div>

          <form onSubmit={handleLookup} className="mt-8">
            <label
              htmlFor="barcode"
              className="mb-2 block text-sm font-semibold text-[#344637]"
            >
              Barcode number
            </label>

            <input
              id="barcode"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={barcode}
              onChange={(event) => {
                setBarcode(event.target.value.replace(/\D/g, "").slice(0, 14));
                setError("");
                setProductId(null);
              }}
              placeholder="Enter 8–14 digit barcode"
              className="w-full rounded-xl border border-[#DCE4DA] bg-[#FCFCFA] px-5 py-4 text-sm outline-none transition focus:border-[#66816e] focus:ring-2 focus:ring-[#66816e]/10"
            />

            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-5 w-full rounded-xl bg-[#214B35] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#173725]"
            >
              Find product →
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-[#9AA397]">
            Demo barcodes are currently connected to mock product data.
          </p>
        </section>

        {product && (
          <section className="mt-8 overflow-hidden rounded-3xl border border-[#E8E8DE] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#214B35]">
                Product found
              </h2>
              <span className="rounded-full bg-[#EAF0E6] px-3 py-1 text-xs font-semibold text-[#46634D]">
                ✓ Matched
              </span>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="relative h-48 w-full overflow-hidden rounded-2xl bg-[#F2F4EC] sm:w-48 sm:shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 192px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#84927C]">
                  {product.category}
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-[#214B35]">
                  {product.name}
                </h3>

                <p className="mt-2 text-sm text-[#849083]">
                  {product.unit}
                </p>

                <p className="mt-4 text-2xl font-bold text-[#214B35]">
                  ₹{displayPrice.toFixed(2)}
                </p>

                {offer && (
                  <p className="mt-1 text-xs font-semibold text-[#66815E]">
                    {offer.discountPercentage}% OFF · Save ₹
                    {(product.price - displayPrice).toFixed(2)}
                  </p>
                )}

                <p className="mt-4 text-sm">
                  Availability:{" "}
                  <span className="font-semibold">
                    {getStockLabel(product.stock)}
                  </span>
                </p>

                <p className="mt-2 text-sm text-[#718078]">
                  Store location: Aisle {product.aisleCode}
                </p>

                <Link
                  href={`/aisles?aisle=${product.aisleCode}`}
                  className="mt-3 inline-block text-sm font-semibold text-[#66815E] underline underline-offset-4"
                >
                  View aisle location →
                </Link>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAddToBasket}
              disabled={product.stock === "out_of_stock"}
              className="mt-7 w-full rounded-xl bg-[#214B35] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#173725] disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {product.stock === "out_of_stock"
                ? "Currently unavailable"
                : "Add to basket"}
            </button>
          </section>
        )}

        <div className="mt-8 text-center">
          <p className="text-sm text-[#849083]">
            Prefer browsing?{" "}
            <Link
              href="/"
              className="font-semibold text-[#214B35] underline underline-offset-4"
            >
              Explore our catalogue
            </Link>
          </p>
        </div>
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
