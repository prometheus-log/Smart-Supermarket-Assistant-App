
"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";import Link from "next/link";
import { aisles } from "@/data/aisles";

function AislesContent() {
  const searchParams = useSearchParams();
  const aisleParam = searchParams.get("aisle");

  const [search, setSearch] = useState("");

  const [selectedAisle, setSelectedAisle] = useState(() =>
    aisles.some((aisle) => aisle.code === aisleParam)
      ? aisleParam!
      : "A1"
  );
  
  const filteredAisles = useMemo(() => {
    return aisles.filter(
      (aisle) =>
        aisle.name.toLowerCase().includes(search.toLowerCase()) ||
        aisle.code.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const selected =
    filteredAisles.find((aisle) => aisle.code === selectedAisle) ??
    filteredAisles[0];

  return (
    <main className="min-h-screen bg-[#f8f7f2] px-5 py-10 text-[#233d32] md:px-10">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="text-sm font-medium text-[#66816e] hover:underline"
        >
          ← Back to home
        </Link>

        <section className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a9b78]">
            Find your way
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Store Aisle Finder
          </h1>

          <p className="mt-4 max-w-2xl text-[#718078]">
            Find the products you need and discover exactly where they are
            located in our store.
          </p>
        </section>

        <div className="mt-8">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search aisles or categories..."
            className="w-full rounded-2xl border border-[#dce4da] bg-white px-5 py-4 outline-none transition focus:border-[#66816e] md:max-w-xl"
          />
        </div>

        <section className="mt-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold">Interactive store map</h2>
              <p className="mt-1 text-sm text-[#829087]">
                Select an aisle to view its location.
              </p>
            </div>

            <span className="rounded-full bg-[#eaf0e6] px-3 py-1 text-xs font-semibold text-[#46634d]">
              {filteredAisles.length} locations shown
            </span>
          </div>

          <div className="relative h-[360px] overflow-hidden rounded-3xl border border-[#dce4da] bg-[#edf0e7] shadow-sm md:h-[430px]">
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(#d2dccf 1px, transparent 1px), linear-gradient(90deg, #d2dccf 1px, transparent 1px)",
                backgroundSize: "35px 35px",
              }}
            />

            <div className="absolute left-1/2 top-1/2 h-[65%] w-[12%] -translate-x-1/2 -translate-y-1/2 rounded-xl border-x-2 border-dashed border-[#c4cfbd] bg-[#f8f7f2]" />

            <div className="absolute left-3 top-3 rounded-lg bg-white/90 px-3 py-2 text-xs font-semibold text-[#718078] shadow-sm">
              STORE FLOOR PLAN
            </div>

            <div className="absolute bottom-3 right-3 rounded-lg bg-white/90 px-3 py-2 text-xs text-[#718078] shadow-sm">
              Select a marker
            </div>

            {filteredAisles.map((aisle) => {
              const isSelected = selected?.code === aisle.code;

              return (
                <button
                  key={aisle.code}
                  type="button"
                  onClick={() => setSelectedAisle(aisle.code)}
                  style={{
                    left: `${aisle.position.x}%`,
                    top: `${aisle.position.y}%`,
                  }}
                  className={`absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 transition ${
                    isSelected ? "scale-110" : "hover:scale-105"
                  }`}
                  aria-label={`Select ${aisle.code}: ${aisle.name}`}
                  aria-pressed={isSelected}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 text-sm font-bold shadow-md transition md:h-12 md:w-12 ${
                      isSelected
                        ? "border-[#294b39] bg-[#294b39] text-white"
                        : "border-white bg-white text-[#46634d]"
                    }`}
                  >
                    {aisle.code}
                  </span>

                  <span
                    className={`max-w-[105px] rounded-md px-2 py-1 text-center text-[10px] font-semibold shadow-sm md:max-w-[130px] md:text-xs ${
                      isSelected
                        ? "bg-[#294b39] text-white"
                        : "bg-white/95 text-[#46634d]"
                    }`}
                  >
                    {aisle.name}
                  </span>
                </button>
              );
            })}
          </div>

          {selected && (
            <div className="mt-5 rounded-2xl border border-[#dce4da] bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8a9b78]">
                Selected location
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold">{selected.name}</h3>
                  <p className="mt-1 text-sm text-[#718078]">
                    Aisle {selected.code} · Position X:{" "}
                    {selected.position.x}, Y: {selected.position.y}
                  </p>
                </div>

                <span className="rounded-xl bg-[#eaf0e6] px-4 py-2 font-bold text-[#46634d]">
                  {selected.code}
                </span>
              </div>
            </div>
          )}
        </section>

        <section className="mt-12">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold">Available aisles</h2>
            <span className="text-sm text-[#718078]">
              {filteredAisles.length} aisles
            </span>
          </div>

          {filteredAisles.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {filteredAisles.map((aisle) => (
                <button
                  key={aisle.code}
                  type="button"
                  onClick={() => {
                    setSelectedAisle(aisle.code);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={`rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                    selected?.code === aisle.code
                      ? "border-[#66816e] bg-[#f0f4ec]"
                      : "border-[#e4e9df] bg-white"
                  }`}
                >
                  <span className="inline-flex rounded-lg bg-[#eaf0e6] px-3 py-1 text-sm font-bold text-[#46634d]">
                    {aisle.code}
                  </span>

                  <h3 className="mt-5 text-lg font-semibold">
                    {aisle.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#8a978d]">
                    Store location: {aisle.position.x},{" "}
                    {aisle.position.y}
                  </p>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl bg-white p-10 text-center">
              <h3 className="font-semibold">No aisles found</h3>
              <p className="mt-2 text-sm text-[#718078]">
                Try searching for another category or aisle code.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
export default function AislesPage() {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#f8f7f2]" />}>
      <AislesContent />
    </Suspense>
  );
}