"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine, MenuItem } from "@/types/menu";
import { cartSubtotal, isCartValid } from "@/lib/whatsapp";

const STORAGE_KEY = "buraco.cart.v1";

interface CartContextValue {
  lines: CartLine[];
  count: number;
  subtotal: number;
  valid: boolean;
  isOpen: boolean;
  /** true até o estado ser lido do dispositivo (evita erro de hidratação). */
  hydrated: boolean;
  lastAddedAt: number | null;
  addItem: (item: MenuItem, quantity?: number, options?: Record<string, string[]>) => void;
  removeLine: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

/** Identificador estável de linha (produto + opções escolhidas). */
function lineKey(itemId: string, options?: Record<string, string[]>): string {
  if (!options || Object.keys(options).length === 0) return itemId;
  const suffix = Object.keys(options)
    .sort()
    .map((k) => `${k}:${[...options[k]].sort().join("+")}`)
    .join("|");
  return `${itemId}::${suffix}`;
}

function sameLine(a: CartLine, key: string): boolean {
  return lineKey(a.item.id, a.selectedOptions) === key;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastAddedAt, setLastAddedAt] = useState<number | null>(null);

  // Lê o carrinho persistido apenas no cliente — previne divergência de hidratação.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartLine[];
        if (Array.isArray(parsed)) {
          setLines(
            parsed.filter(
              (l) => l && l.item && typeof l.item.id === "string" && l.quantity > 0
            )
          );
        }
      }
    } catch {
      // Armazenamento indisponível ou corrompido — recomeça vazio.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignora quota/privado */
    }
  }, [lines, hydrated]);

  const addItem = useCallback(
    (item: MenuItem, quantity = 1, options?: Record<string, string[]>) => {
      const key = lineKey(item.id, options);
      setLines((prev) => {
        const existing = prev.find((l) => sameLine(l, key));
        if (existing) {
          return prev.map((l) =>
            sameLine(l, key) ? { ...l, quantity: Math.min(l.quantity + quantity, 99) } : l
          );
        }
        return [...prev, { item, quantity, selectedOptions: options ?? {} }];
      });
      setLastAddedAt(Date.now());
    },
    []
  );

  const removeLine = useCallback((lineId: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l.item.id, l.selectedOptions) !== lineId));
  }, []);

  const updateQuantity = useCallback((lineId: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => lineKey(l.item.id, l.selectedOptions) !== lineId)
        : prev.map((l) =>
            lineKey(l.item.id, l.selectedOptions) === lineId
              ? { ...l, quantity: Math.min(quantity, 99) }
              : l
          )
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((n, l) => n + l.quantity, 0);
    return {
      lines,
      count,
      subtotal: cartSubtotal(lines),
      valid: isCartValid(lines),
      isOpen,
      hydrated,
      lastAddedAt,
      addItem,
      removeLine,
      updateQuantity,
      clear,
      open,
      close,
    };
  }, [lines, isOpen, hydrated, lastAddedAt, addItem, removeLine, updateQuantity, clear, open, close]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
