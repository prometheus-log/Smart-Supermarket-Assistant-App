
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { products } from "@/data/products";
import type { ShoppingList, ShoppingListItem } from "@/data/shopping-list";

const initialLists: ShoppingList[] = [
  {
    id: "list-1",
    name: "Weekly Groceries",
    items: [],
  },
  {
    id: "list-2",
    name: "Monthly Essentials",
    items: [],
  },
];

export default function ShoppingListPage() {
  const [lists, setLists] = useState<ShoppingList[]>(initialLists);
  const [activeListId, setActiveListId] = useState("list-1");
  const [newListName, setNewListName] = useState("");
  const [showNewList, setShowNewList] = useState(false);
  const [editingListId, setEditingListId] = useState<string | null>(null);
const [editingName, setEditingName] = useState("");
const [hydrated, setHydrated] = useState(false);
const skipFirstSave = useRef(true);

useEffect(() => {
  const timer = window.setTimeout(() => {
    try {
      const saved = localStorage.getItem("freshmart-shopping-lists");

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed) && parsed.length > 0) {
          setLists(parsed);

          setActiveListId((current) =>
            parsed.some((list) => list.id === current)
              ? current
              : parsed[0].id
          );
        }
      }
    } catch {
      console.error("Could not load saved shopping lists.");
    }

    setHydrated(true);
  }, 0);

  return () => window.clearTimeout(timer);
}, []);

useEffect(() => {
  if (!hydrated) return;

  if (skipFirstSave.current) {
    skipFirstSave.current = false;
    return;
  }

  localStorage.setItem(
    "freshmart-shopping-lists",
    JSON.stringify(lists)
  );
}, [lists, hydrated]);

  const activeList = lists.find((list) => list.id === activeListId);

  const updateActiveList = (
    updater: (items: ShoppingListItem[]) => ShoppingListItem[]
  ) => {
    setLists((currentLists) =>
      currentLists.map((list) =>
        list.id === activeListId
          ? { ...list, items: updater(list.items) }
          : list
      )
    );
  };

  const addProduct = (productId: number) => {
    const product = products.find((item) => item.id === productId);
    if (!product || product.stock === "out_of_stock") return;

    updateActiveList((items) => {
      const existing = items.find((item) => item.productId === productId);

      if (existing) {
        return items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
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

  const createList = () => {
    const name = newListName.trim();
    if (!name) return;

    const newList: ShoppingList = {
      id: `list-${Date.now()}`,
      name,
      items: [],
    };

    setLists((current) => [...current, newList]);
    setActiveListId(newList.id);
    setNewListName("");
    setShowNewList(false);
  };

  const renameList = (listId: string) => {
  const name = editingName.trim();
  if (!name) return;

  setLists((current) =>
    current.map((list) =>
      list.id === listId ? { ...list, name } : list
    )
  );

  setEditingListId(null);
  setEditingName("");
};

const deleteList = (listId: string) => {
  if (lists.length <= 1) {
    alert("You must keep at least one shopping list.");
    return;
  }

  const list = lists.find((item) => item.id === listId);

  if (!list) return;

  const confirmed = window.confirm(
    `Are you sure you want to delete "${list.name}"? This cannot be undone.`
  );

  if (!confirmed) return;

  const remaining = lists.filter((item) => item.id !== listId);

  setLists(remaining);

  if (activeListId === listId) {
    setActiveListId(remaining[0].id);
  }
};

  const total = activeList?.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  ) ?? 0;

  const completedCount =
    activeList?.items.filter((item) => item.isCompleted).length ?? 0;

  return (
    <main className="min-h-screen bg-[#F8F7F2] px-5 py-10 text-[#24352A] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-medium text-[#66816e] hover:underline">
          ← Back to shopping
        </Link>

        <section className="mt-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#84927C]">
            Plan your shopping
          </p>
          <h1 className="mt-3 text-4xl font-bold text-[#214B35] md:text-5xl">
            My Shopping Lists
          </h1>
          <p className="mt-3 text-[#718078]">
            Organise your groceries and keep track of everything you need.
          </p>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Your lists</h2>

            <button
              onClick={() => setShowNewList(!showNewList)}
              className="rounded-full bg-[#214B35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#173725]"
            >
              + Create new list
            </button>
          </div>

          {showNewList && (
            <div className="mb-5 flex flex-wrap gap-3 rounded-2xl border border-[#DDE3D7] bg-white p-4">
              <input
                value={newListName}
                onChange={(event) => setNewListName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") createList();
                }}
                placeholder="Enter list name..."
                className="min-w-0 flex-1 rounded-xl border border-[#DDE3D7] px-4 py-3 text-sm outline-none focus:border-[#78936D]"
              />
              <button
                onClick={createList}
                className="rounded-xl bg-[#214B35] px-5 py-3 text-sm font-semibold text-white"
              >
                Create
              </button>
            </div>
          )}

          
<div className="flex flex-wrap gap-3">
  {lists.map((list) => (
    <div
      key={list.id}
      className={`flex items-center gap-2 rounded-xl border p-2 ${
        activeListId === list.id
          ? "border-[#214B35] bg-[#214B35] text-white"
          : "border-[#DDE3D7] bg-white text-[#526657]"
      }`}
    >
      {editingListId === list.id ? (
        <>
          <input
            value={editingName}
            onChange={(event) => setEditingName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") renameList(list.id);
            }}
            className="w-40 rounded-lg border border-[#DDE3D7] bg-white px-3 py-2 text-sm font-medium text-[#214B35] outline-none placeholder:text-[#9AA397] focus:border-[#78936D] focus:ring-2 focus:ring-[#78936D]/20"            autoFocus
          />

          <button
            onClick={() => renameList(list.id)}
            className="text-sm font-bold"
          >
            Save
          </button>

          <button
            onClick={() => setEditingListId(null)}
            className="text-sm"
          >
            Cancel
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => setActiveListId(list.id)}
            className="px-2 py-2 text-sm font-semibold"
          >
            {list.name} ({list.items.length})
          </button>

          <button
            onClick={() => {
              setEditingListId(list.id);
              setEditingName(list.name);
            }}
            aria-label={`Rename ${list.name}`}
            className="px-1 text-xs opacity-75 hover:opacity-100"
          >
            ✎
          </button>

          <button
            onClick={() => deleteList(list.id)}
            aria-label={`Delete ${list.name}`}
            className="px-1 text-xs opacity-75 hover:opacity-100"
          >
            ×
          </button>
        </>
      )}
    </div>
  ))}
</div>

        </section>

        {activeList && (
          <>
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
                  ₹{total}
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
                      <p className="mt-1 text-sm text-[#849083]">
                        ₹{product.price} · {product.unit}
                      </p>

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
              <h2 className="mb-5 text-xl font-bold">
                {activeList.name}
              </h2>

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
                            updateActiveList((items) =>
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
                            ₹{item.price} · {item.unit}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            updateActiveList((items) =>
                              items.map((current) =>
                                current.id === item.id
                                  ? {
                                      ...current,
                                      quantity: Math.max(
                                        1,
                                        current.quantity - 1
                                      ),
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
                            updateActiveList((items) =>
                              items.map((current) =>
                                current.id === item.id
                                  ? {
                                      ...current,
                                      quantity: current.quantity + 1,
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
                          ₹{item.price * item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateActiveList((items) =>
                              items.filter(
                                (current) => current.id !== item.id
                              )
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
          </>
        )}
      </div>
    </main>
  );
}
