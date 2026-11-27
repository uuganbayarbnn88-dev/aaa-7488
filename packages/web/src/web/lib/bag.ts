import { products } from './catalog';

type Bag = Record<string, number>;
const storageKey = 'ethernyx-bag-v1';
let currentBag: Bag = {};

export function loadBag(): Bag {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '{}') as Partial<Bag> | null;
    const bag: Bag = {};
    for (const { id } of products) {
      const quantity = saved?.[id];
      if (typeof quantity === 'number' && Number.isInteger(quantity) && quantity > 0) bag[id] = Math.min(20, quantity);
    }
    return bag;
  } catch { return currentBag; }
}

export function saveBag(bag: Bag) {
  currentBag = bag;
  try { localStorage.setItem(storageKey, JSON.stringify(bag)); } catch { /* in-memory fallback */ }
}
