"use client";

import { useSyncExternalStore } from "react";

export type BasketItem = {
  productId: number;
  name: string;
  price: number;
  unit: string;
  image: string;
  quantity: number;
};

const EMPTY_BASKET: BasketItem[] = [];

type BasketProduct = {
  id: number;
  name: string;
  price: number;
  unit: string;
  image: string;
};

const STORAGE_KEY = "freshmart-basket";

let basket: BasketItem[] = [];
let isInitialized = false;

const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

function saveBasket() {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
  }
}

function initializeBasket() {
  if (isInitialized || typeof window === "undefined") return;

  isInitialized = true;

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        basket = parsed;
      }
    }
  } catch {
    console.error("Could not load saved basket.");
  }
}

function subscribe(listener: () => void) {
  initializeBasket();
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return basket;
}

function getServerSnapshot() {
  return EMPTY_BASKET;
}

export function useBasket() {
  return useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );
}

export function addToBasket(product: BasketProduct, quantity = 1) {
  initializeBasket();

  const existing = basket.find(
    (item) => item.productId === product.id
  );

  if (existing) {
    basket = basket.map((item) =>
      item.productId === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  } else {
    basket = [
      ...basket,
      {
        productId: product.id,
        name: product.name,
        price: product.price,
        unit: product.unit,
        image: product.image,
        quantity,
      },
    ];
  }

  saveBasket();
  notify();
}

export function updateBasketQuantity(
  productId: number,
  quantity: number
) {
  basket = basket.map((item) =>
    item.productId === productId
      ? { ...item, quantity: Math.max(1, quantity) }
      : item
  );

  saveBasket();
  notify();
}

export function removeFromBasket(productId: number) {
  basket = basket.filter(
    (item) => item.productId !== productId
  );

  saveBasket();
  notify();
}

export function clearBasket() {
  basket = [];
  saveBasket();
  notify();
}