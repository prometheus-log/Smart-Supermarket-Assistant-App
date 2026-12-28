
"use client";

import Link from "next/link";
import Image from "next/image";
import { useSyncExternalStore, useState } from "react";
import {
  useBasket,
  updateBasketQuantity,
  removeFromBasket,
  clearBasket,
} from "@/lib/basket-store";

import {
  getActiveOffer,
  getDiscountedPrice,
} from "@/data/offers";

const BUDGET_KEY = "freshmart-budget";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function BasketPage() {
  const basket = useBasket();
  const loaded = useSyncExternalStore(
  subscribe,
  getClientSnapshot,
  getServerSnapshot
);

const [budget, setBudget] = useState(() =>
  typeof window !== "undefined"
    ? localStorage.getItem(BUDGET_KEY) ?? ""
    : ""
);

  const subtotal = basket.reduce(
  (total, item) => total + item.price * item.quantity,
  0
);

const finalTotal = basket.reduce((total, item) => {
  const offer = getActiveOffer(item.productId);

  const discountedPrice = offer
    ? getDiscountedPrice(item.price, offer.discountPercentage)
    : item.price;

  return total + discountedPrice * item.quantity;
}, 0);

const totalSavings = subtotal - finalTotal;

const budgetAmount = Number(budget);
const hasBudget = budget.trim() !== "" && budgetAmount > 0;
const isOverBudget = hasBudget && finalTotal > budgetAmount;
const remaining = hasBudget ? budgetAmount - finalTotal : 0;


  function saveBudget(value: string) {
    setBudget(value);

    if (value.trim() === "") {
      localStorage.removeItem(BUDGET_KEY);
    } else {
      localStorage.setItem(BUDGET_KEY, value);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f8f2] px-5 py-10 text-[#233d2e] md:px-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#66816c] hover:text-[#233d2e]"
        >
          ← Continue shopping
        </Link>

        <div className="mb-8 mt-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9aab91]">
            Your shopping
          </p>
          <h1 className="mt-2 text-4xl font-bold">My Basket</h1>
          <p className="mt-2 text-[#758477]">
            Everything you need, all in one place.
          </p>
        </div>

        {basket.length === 0 ? (
          <section className="rounded-3xl border border-[#e4e9df] bg-white px-6 py-16 text-center shadow-sm">
            <div className="text-6xl">🛒</div>
            <h2 className="mt-5 text-2xl font-bold">
              Your basket is empty
            </h2>
            <p className="mt-2 text-[#788779]">
              Looks like you haven&apos;t added anything yet.
            </p>
            <Link
              href="/"
              className="mt-7 inline-block rounded-full bg-[#315b3d] px-7 py-3 font-semibold text-white hover:bg-[#24482f]"
            >
              Explore products
            </Link>
          </section>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
            <section className="space-y-4">
              {basket.map((item) => {
  const offer = getActiveOffer(item.productId);

  const discountedUnitPrice = offer
    ? getDiscountedPrice(item.price, offer.discountPercentage)
    : item.price;

  const lineTotal = discountedUnitPrice * item.quantity;

  return (
                <article
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-2xl border border-[#e5e9df] bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f2f5ec]">
                    <Image
                    src={item.image}
                    alt={item.name}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold">{item.name}</h3>
                    <p className="mt-1 text-sm text-[#829080]">
                      {item.unit}
                    </p>
                    <div className="mt-2">
  <p className="font-semibold">
    ₹{discountedUnitPrice.toFixed(2)}
  </p>

  {offer && (
    <div className="mt-1 flex flex-wrap items-center gap-2">
      <span className="text-xs text-gray-400 line-through">
        ₹{item.price.toFixed(2)}
      </span>

      <span className="rounded-full bg-red-100 px-2 py-1 text-xs font-bold text-red-600">
        {offer.discountPercentage}% OFF
      </span>
    </div>
  )}
</div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-3 rounded-full border border-[#dfe6d9] px-3 py-2">
                      <button
                        onClick={() =>
                          updateBasketQuantity(
                            item.productId,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        className="font-bold disabled:opacity-30"
                        aria-label={`Decrease ${item.name} quantity`}
                      >
                        −
                      </button>

                      <span className="min-w-5 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateBasketQuantity(
                            item.productId,
                            item.quantity + 1
                          )
                        }
                        className="font-bold"
                        aria-label={`Increase ${item.name} quantity`}
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <div className="text-right">
  <p className="font-bold">
    ₹{lineTotal.toFixed(2)}
  </p>

  {offer && (
    <p className="text-xs text-gray-400 line-through">
      ₹{(item.price * item.quantity).toFixed(2)}
    </p>
  )}
</div>
                      <button
                        onClick={() =>
                          removeFromBasket(item.productId)
                        }
                        className="mt-1 text-xs font-medium text-red-500 hover:text-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                                </article>
  );
})}

              <button
                onClick={clearBasket}
                className="text-sm font-semibold text-red-500 hover:text-red-700"
              >
                Clear entire basket
              </button>
            </section>

            <aside className="h-fit space-y-5 rounded-3xl border border-[#e5e9df] bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold">Order Summary</h2>

              <div className="flex justify-between text-sm text-[#788779]">
                <span>Total items</span>
                <span>
                  {basket.reduce(
                    (total, item) => total + item.quantity,
                    0
                  )}
                </span>
              </div>

             <div className="space-y-4 border-t border-[#edf0e9] pt-4">
  <div className="flex justify-between">
    <span className="font-semibold">Subtotal</span>
    <span className="font-semibold">
      ₹{subtotal.toFixed(2)}
    </span>
  </div>

  <div className="flex justify-between text-sm text-[#56805B]">
    <span>Offer savings</span>
    <span className="font-semibold">
      −₹{totalSavings.toFixed(2)}
    </span>
  </div>

  <div className="flex justify-between border-t border-[#edf0e9] pt-4">
    <span className="text-lg font-bold">Final payable</span>
    <span className="text-xl font-bold text-[#315b3d]">
      ₹{finalTotal.toFixed(2)}
    </span>
  </div>
</div>

              <div className="border-t border-[#edf0e9] pt-5">
                <label
                  htmlFor="budget"
                  className="font-semibold"
                >
                  Set your shopping budget
                </label>

                <div className="mt-3 flex items-center rounded-xl border border-[#dfe6d9] px-4">
                  <span className="text-[#829080]">₹</span>
                  <input
                    id="budget"
                    type="number"
                    min="1"
                    value={budget}
                    onChange={(event) =>
                      saveBudget(event.target.value)
                    }
                    placeholder="Enter budget amount"
                    className="w-full bg-transparent px-3 py-3 outline-none"
                  />
                </div>

                {!loaded ? null : hasBudget ? (
                  <div
                    className={`mt-4 rounded-xl p-4 text-sm ${
                      isOverBudget
                        ? "bg-red-50 text-red-700"
                        : "bg-[#edf5e9] text-[#315b3d]"
                    }`}
                  >
                    {isOverBudget ? (
                      <>
                        <p className="font-bold">
                          ⚠️ Budget exceeded!
                        </p>
                        <p className="mt-1">
                          You are ₹{Math.abs(remaining).toFixed(2)} over your budget.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-bold">
                          ✓ You are within budget!
                        </p>
                        <p className="mt-1">
                          ₹{remaining.toFixed(2)} remaining.
                        </p>
                      </>
                    )}
                  </div>
                ) : (
                  <p className="mt-3 text-xs text-[#899588]">
                    Enter a budget to track your spending.
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-[#f3f6ee] p-4 text-xs leading-5 text-[#718071]">
  Your order total and offer savings update automatically when you change quantities or remove products. Budget tracking uses the final payable amount.
</div>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
