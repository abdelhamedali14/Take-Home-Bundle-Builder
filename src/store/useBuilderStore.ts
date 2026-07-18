import { create } from "zustand";
import type { SelectionKey, StepId } from "@/types/product";
import { firstVariantId, products, selectionKey } from "@/data/catalog";

const STORAGE_KEY = "bundle-builder";
const STORAGE_VERSION = 1;
/** Upper clamp for any quantity — shared with the stepper's default `max`. */
export const MAX_QTY = 99;
const DEFAULT_OPEN_STEP: StepId = "cameras";

/** The shopper's configuration — what gets persisted to localStorage. */
interface PersistedState {
  quantities: Record<SelectionKey, number>;
  activeVariant: Record<string, string>;
}

/** Versioned envelope actually written to localStorage. */
interface StoredEnvelope extends PersistedState {
  version: number;
}

interface BuilderState extends PersistedState {
  /** The single expanded step, or null when all are collapsed. Not persisted. */
  openStep: StepId | null;
  /**
   * True when the current configuration is safely in localStorage. Every
   * mutation autosaves, so this is normally true — it only reads false on a
   * pristine first visit or when the storage write itself failed (private
   * mode / quota), in which case the Save link honestly stays unsaved.
   */
  saved: boolean;

  // Quantity actions — all operate on a resolved SelectionKey.
  setQuantity: (key: SelectionKey, qty: number) => void;
  increment: (key: SelectionKey) => void;
  decrement: (key: SelectionKey) => void;

  // Variant + accordion.
  setActiveVariant: (productId: string, variantId: string) => void;
  setOpenStep: (stepId: StepId | null) => void;

  // Explicit "Save my system for later" (autosave already runs on mutations).
  saveNow: () => void;
}

const clampQty = (n: number) => Math.max(0, Math.min(MAX_QTY, Math.round(n)));

/**
 * Persist a configuration to localStorage. Returns whether the write actually
 * succeeded so the UI never claims "saved" when storage is unavailable.
 */
function persist(
  quantities: Record<SelectionKey, number>,
  activeVariant: Record<string, string>,
): boolean {
  if (typeof window === "undefined") return false;
  try {
    const envelope: StoredEnvelope = {
      version: STORAGE_VERSION,
      quantities,
      activeVariant,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(envelope));
    return true;
  } catch {
    return false; // private mode / quota exceeded — non-fatal
  }
}

/** Persist + the store patch every mutation shares (single save protocol). */
function commit(
  quantities: Record<SelectionKey, number>,
  activeVariant: Record<string, string>,
): Pick<BuilderState, "quantities" | "activeVariant" | "saved"> {
  return { quantities, activeVariant, saved: persist(quantities, activeVariant) };
}

/** Seed quantities + active variants from the catalog's default state (first visit). */
function computeDefaults(): PersistedState {
  const quantities: Record<SelectionKey, number> = {};
  const activeVariant: Record<string, string> = {};

  for (const product of products) {
    const firstVariant = firstVariantId(product);
    if (firstVariant) {
      activeVariant[product.id] = firstVariant;
      // Default quantity seeds the default (first) variant.
      if (product.defaultQuantity > 0) {
        quantities[selectionKey(product.id, firstVariant)] =
          product.defaultQuantity;
      }
    } else if (product.defaultQuantity > 0) {
      quantities[selectionKey(product.id)] = product.defaultQuantity;
    }
  }

  return { quantities, activeVariant };
}

/**
 * Reconcile a raw persisted payload against the *current* catalog so a returning
 * shopper's saved system is restored faithfully but can never be corrupt:
 *  - reject a missing / malformed / wrong-version payload (→ null, use defaults)
 *  - drop quantities & active-variants for products/variants that no longer exist
 *  - clamp every quantity into [0, MAX_QTY]
 *  - re-assert required minimums (e.g. the Sense Hub can never fall below 1)
 *
 * Note quantities are rebuilt purely from the saved payload (not merged with
 * defaults) so an item the shopper intentionally removed stays removed.
 */
function reconcile(raw: unknown): PersistedState | null {
  if (!raw || typeof raw !== "object") return null;
  const envelope = raw as Partial<StoredEnvelope>;
  if (envelope.version !== STORAGE_VERSION) return null;

  const savedQty = (envelope.quantities ?? {}) as Record<string, unknown>;
  const savedVariant = (envelope.activeVariant ?? {}) as Record<
    string,
    unknown
  >;

  // Start from valid defaults so every product always resolves an active variant.
  const activeVariant = computeDefaults().activeVariant;
  const quantities: Record<SelectionKey, number> = {};

  for (const product of products) {
    // Honour the saved active variant only if it still exists on the product.
    const saved = savedVariant[product.id];
    if (
      typeof saved === "string" &&
      product.variants?.some((v) => v.id === saved)
    ) {
      activeVariant[product.id] = saved;
    }

    const keys = product.variants?.length
      ? product.variants.map((v) => selectionKey(product.id, v.id))
      : [selectionKey(product.id)];

    for (const key of keys) {
      const value = savedQty[key];
      const qty = clampQty(typeof value === "number" ? value : 0);
      if (qty > 0) quantities[key] = qty;
    }

    // Required, variant-less products (the hub) are pinned at their minimum.
    const min = product.min ?? 0;
    if (product.required && min > 0 && !product.variants?.length) {
      const key = selectionKey(product.id);
      quantities[key] = Math.max(quantities[key] ?? 0, min);
    }
  }

  return { quantities, activeVariant };
}

/** Read persisted config on load; fall back to catalog defaults. */
function loadInitial(): { state: PersistedState; saved: boolean } {
  const defaults = computeDefaults();
  if (typeof window === "undefined") return { state: defaults, saved: false };

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { state: defaults, saved: false };
    const reconciled = reconcile(JSON.parse(raw));
    if (!reconciled) return { state: defaults, saved: false };
    // A restored config counts as saved — it came from storage.
    return { state: reconciled, saved: true };
  } catch {
    return { state: defaults, saved: false };
  }
}

const initial = loadInitial();

export const useBuilderStore = create<BuilderState>((set, get) => ({
  ...initial.state,
  openStep: DEFAULT_OPEN_STEP,
  saved: initial.saved,

  setQuantity: (key, qty) =>
    set((state) => {
      const next = { ...state.quantities };
      const clamped = clampQty(qty);
      if (clamped <= 0) delete next[key];
      else next[key] = clamped;
      // Autosave every change so a plain page reload restores the system exactly,
      // even without clicking "Save my system for later".
      return commit(next, state.activeVariant);
    }),

  increment: (key) => get().setQuantity(key, (get().quantities[key] ?? 0) + 1),
  decrement: (key) => get().setQuantity(key, (get().quantities[key] ?? 0) - 1),

  setActiveVariant: (productId, variantId) =>
    set((state) =>
      // Active colour is part of the saved system, so persist it too.
      commit(state.quantities, {
        ...state.activeVariant,
        [productId]: variantId,
      }),
    ),

  setOpenStep: (stepId) => set({ openStep: stepId }),

  // The explicit "Save my system for later" link. Autosave already keeps
  // localStorage in sync, so this is a reassurance affordance — but it retries
  // the write, which matters if earlier autosaves failed.
  saveNow: () => set((state) => commit(state.quantities, state.activeVariant)),
}));

/** True when the current configuration is safely stored (drives the Save link). */
export function useIsSaved(): boolean {
  return useBuilderStore((s) => s.saved);
}
