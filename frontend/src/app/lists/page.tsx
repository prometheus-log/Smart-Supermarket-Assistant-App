
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ShoppingList } from "@/data/shopping-list";

const initialLists: ShoppingList[] = [
  { id: "list-1", name: "Weekly Groceries", items: [] },
  { id: "list-2", name: "Monthly Essentials", items: [] },
];

export default function ListsPage() {
  const [lists, setLists] = useState<ShoppingList[]>(initialLists);
  const [newListName, setNewListName] = useState("");
  const [showNewList, setShowNewList] = useState(false);
  const [editingListId, setEditingListId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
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
        console.error("Could not load saved shopping lists.");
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

  const createList = () => {
    const name = newListName.trim();
    if (!name) return;

    const newList: ShoppingList = {
      id: `list-${Date.now()}`,
      name,
      items: [],
    };

    setLists((current) => [...current, newList]);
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

    if (!window.confirm(`Delete "${list.name}"? This cannot be undone.`)) {
      return;
    }

    setLists((current) => current.filter((item) => item.id !== listId));
  };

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
                className="min-w-0 flex-1 rounded-xl border border-[#DDE3D7] px-4 py-3 text-sm"
              />
              <button
                onClick={createList}
                className="rounded-xl bg-[#214B35] px-5 py-3 text-sm font-semibold text-white"
              >
                Create
              </button>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lists.map((list) => (
              <div
                key={list.id}
                className="rounded-2xl border border-[#E4E9DF] bg-white p-5"
              >
                {editingListId === list.id ? (
                  <div className="space-y-3">
                    <input
                      value={editingName}
                      onChange={(event) => setEditingName(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") renameList(list.id);
                      }}
                      className="w-full rounded-lg border border-[#DDE3D7] px-3 py-2 text-sm"
                    />
                    <div className="flex gap-3">
                      <button onClick={() => renameList(list.id)} className="text-sm font-bold text-[#214B35]">
                        Save
                      </button>
                      <button onClick={() => setEditingListId(null)} className="text-sm">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-semibold text-[#214B35]">
                      {list.name}
                    </h3>

                    <p className="mt-2 text-sm text-[#849083]">
                      {list.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/lists/${list.id}`}
                        className="rounded-full bg-[#214B35] px-5 py-2 text-sm font-semibold text-white"
                      >
                        Open list →
                      </Link>

                      <button
                        onClick={() => {
                          setEditingListId(list.id);
                          setEditingName(list.name);
                        }}
                        aria-label={`Rename ${list.name}`}
                        className="text-sm text-[#66816e]"
                      >
                        Rename
                      </button>

                      <button
                        onClick={() => deleteList(list.id)}
                        aria-label={`Delete ${list.name}`}
                        className="text-sm text-[#B45E56]"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

