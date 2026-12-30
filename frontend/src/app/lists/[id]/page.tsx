
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/data/products";
import { offers } from "@/data/offers";
import type { ShoppingList, ShoppingListItem } from "@/data/shopping-list";

export default function IndividualShoppingListPage() {
  const params = useParams();
  const listId = String(params.id);

  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem("freshmart-shopping-lists");

const defaults: ShoppingList[] = [
  { id: "list-1", name: "Weekly Groceries", items: [] },
  { id: "list-2", name: "Monthly Essentials", items: [] },
];

if (saved) {
  const parsed = JSON.parse(saved);

  if (Array.isArray(parsed)) {
    const existingIds = new Set(parsed.map((list) => list.id));
    const missingLists = defaults.filter(
      (list) => !existingIds.has(list.id)
    );

    setLists([...parsed, ...missingLists]);
  } else {
    setLists(defaults);
  }
} else {
  setLists(defaults);
}
      } catch {
        console.error("Could not load shopping lists.");
      }

      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    localStorage.setItem(
      "freshmart-shopping-lists",
      JSON.stringify(lists)
    );
  }, [lists, hydrated]);

  const activeList = lists.find((list) => list.id === listId);

  const updateItems = (
    updater: (items: ShoppingListItem[]) => ShoppingListItem[]
  ) => {
    setLists((currentLists) =>
      currentLists.map((list) =>
        list.id === listId
          ? { ...list, items: updater(list.items) }
          : list
      )
    );
  };

  const addProduct = (productId: number) => {
    const product = products.find((item) => item.id === productId);

    if (!product || product.stock === "out_of_stock") return;

    updateItems((items) => {
      const existing = items.find((item) => item.productId === productId);

      if (existing) {
        return items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(99, item.quantity + 1) }
            : item
        );
      }

      return [
        ...items,
        {
          id: Date.now(),
          productId: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          quantity: 1,
          isCompleted: false,
        },
      ];
    });
  };

  const getDiscountedPrice = (item: ShoppingListItem) => {
  const product = products.find(
    (product) => product.id === item.productId
  );

  const offer = offers.find(
    (offer) =>
      offer.productId === item.productId && offer.isActive
  );

  const originalPrice = product?.price ?? item.price;

  if (!offer) return originalPrice;

  return originalPrice * (1 - offer.discountPercentage / 100);
};

  const total =
  activeList?.items.reduce(
    (sum, item) => sum + getDiscountedPrice(item) * item.quantity,
    0
  ) ?? 0;

  const completedCount =
    activeList?.items.filter((item) => item.isCompleted).length ?? 0;

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F2]">
        <p className="text-[#214B35]">Loading your shopping list...</p>
      </main>
    );
  }

  if (!activeList) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F7F2] px-6 text-center">
        <h1 className="text-3xl font-bold text-[#214B35]">
          Shopping list not found
        </h1>
        <p className="mt-3 text-[#718078]">
          This list may have been deleted or does not exist.
        </p>
        <Link
          href="/lists"
          className="mt-6 rounded-full bg-[#214B35] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to my lists
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-10 text-[#24352A] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/lists"
          className="text-sm font-medium text-[#66816e] hover:underline"
        >
          ← Back to my lists
        </Link>

        <section className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
            Your shopping list
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#214B35] md:text-5xl">
            {activeList.name}
          </h1>
          <p className="mt-3 text-[#718078]">
            Keep track of your groceries and shopping progress.
          </p>
        </section>

        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#E4E9DF] bg-white p-5">
            <p className="text-sm text-[#849083]">Total items</p>
            <p className="mt-2 text-3xl font-bold text-[#214B35]">
              {activeList.items.reduce(
                (sum, item) => sum + item.quantity,
                0
              )}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E9DF] bg-white p-5">
            <p className="text-sm text-[#849083]">Completed</p>
            <p className="mt-2 text-3xl font-bold text-[#214B35]">
              {completedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4E9DF] bg-white p-5">
            <p className="text-sm text-[#849083]">Estimated total</p>
            <p className="mt-2 text-3xl font-bold text-[#214B35]">
              ₹{total.toFixed(2)}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="mb-5 text-xl font-bold">Add products</h2>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => {
              const unavailable = product.stock === "out_of_stock";

              return (
                <div
                  key={product.id}
                  className="rounded-2xl border border-[#E4E9DF] bg-white p-4"
                >
                  <h3 className="font-semibold">{product.name}</h3>
                  {(() => {
  const offer = offers.find(
    (item) => item.productId === product.id && item.isActive
  );

  const discountedPrice = offer
    ? product.price * (1 - offer.discountPercentage / 100)
    : product.price;

  return (
    <div className="mt-1 text-sm">
      {offer ? (
        <>
          <span className="font-semibold text-[#214B35]">
            ₹{discountedPrice.toFixed(2)}
          </span>
          <span className="ml-2 text-xs text-[#849083] line-through">
            ₹{product.price.toFixed(2)}
          </span>
          <span className="ml-2 text-xs font-bold text-green-700">
            {offer.discountPercentage}% OFF
          </span>
        </>
      ) : (
        <span className="text-[#849083]">₹{product.price} </span>
      )}
      · {product.unit}
    </div>
  );
})()}

                  <button
                    onClick={() => addProduct(product.id)}
                    disabled={unavailable}
                    className="mt-4 w-full rounded-full bg-[#214B35] px-4 py-2 text-xs font-semibold text-white disabled:bg-[#D8DDD5]"
                  >
                    {unavailable ? "Unavailable" : "+ Add to list"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-xl font-bold">Your items</h2>

          {activeList.items.length === 0 ? (
            <div className="rounded-3xl border border-[#E4E9DF] bg-white px-6 py-16 text-center">
              <p className="text-4xl">🛒</p>
              <h3 className="mt-4 text-xl font-semibold">
                Your list is empty
              </h3>
              <p className="mt-2 text-sm text-[#849083]">
                Add products from the section above to get started.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeList.items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E4E9DF] bg-white p-5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <input
                      type="checkbox"
                      checked={item.isCompleted}
                      onChange={(event) =>
                        updateItems((items) =>
                          items.map((current) =>
                            current.id === item.id
                              ? {
                                  ...current,
                                  isCompleted: event.target.checked,
                                }
                              : current
                          )
                        )
                      }
                      className="h-5 w-5 accent-[#214B35]"
                      aria-label={`Mark ${item.name} as completed`}
                    />

                    <div className="min-w-0">
                      <h3
                        className={`font-semibold ${
                          item.isCompleted
                            ? "text-[#9AA397] line-through"
                            : ""
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#849083]">
  ₹{getDiscountedPrice(item).toFixed(2)} · {item.unit}
  {getDiscountedPrice(item) < item.price && (
    <span className="ml-2 font-semibold text-green-700">
      OFFER APPLIED
    </span>
  )}
</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        updateItems((items) =>
                          items.map((current) =>
                            current.id === item.id
                              ? {
                                  ...current,
                                  quantity: Math.max(1, current.quantity - 1),
                                }
                              : current
                          )
                        )
                      }
                      className="h-8 w-8 rounded-full border border-[#DDE3D7]"
                      aria-label={`Decrease ${item.name} quantity`}
                    >
                      −
                    </button>

                    <span className="min-w-5 text-center text-sm font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateItems((items) =>
                          items.map((current) =>
                            current.id === item.id
                              ? {
                                  ...current,
                                  quantity: Math.min(99, current.quantity + 1),
                                }
                              : current
                          )
                        )
                      }
                      className="h-8 w-8 rounded-full border border-[#DDE3D7]"
                      aria-label={`Increase ${item.name} quantity`}
                    >
                      +
                    </button>

                    <span className="min-w-16 text-right text-sm font-bold text-[#214B35]">
                      ₹{(getDiscountedPrice(item) * item.quantity).toFixed(2)}
                    </span>

                    <button
                      onClick={() =>
                        updateItems((items) =>
                          items.filter((current) => current.id !== item.id)
                        )
                      }
                      className="text-sm font-semibold text-[#B45E56] hover:underline"
                      aria-label={`Remove ${item.name}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
