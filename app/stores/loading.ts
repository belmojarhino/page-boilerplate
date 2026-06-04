"use client";

import { create } from "zustand";

interface LoadingStore {
  isOpen: boolean;
  texts: string[];
  currentTextIndex: number;
  showText: boolean;
  showCancel: boolean;
  onCancel: (() => void) | null;
  intervalId: ReturnType<typeof setInterval> | null;

  open: (options?: {
    texts?: string[];
    showText?: boolean;
    showCancel?: boolean;
    onCancel?: () => void;
  }) => void;
  close: () => void;
}

export const useLoadingStore = create<LoadingStore>((set, get) => ({
  isOpen: false,
  texts: ["Carregando..."],
  currentTextIndex: 0,
  showText: true,
  showCancel: false,
  onCancel: null,
  intervalId: null,

  open: (options) => {
    const prev = get();
    if (prev.intervalId) clearInterval(prev.intervalId);

    const texts = options?.texts ?? ["Carregando..."];
    let intervalId: ReturnType<typeof setInterval> | null = null;

    if (texts.length > 1) {
      intervalId = setInterval(() => {
        set((state) => ({
          currentTextIndex: (state.currentTextIndex + 1) % state.texts.length,
        }));
      }, 2500);
    }

    set({
      isOpen: true,
      texts,
      currentTextIndex: 0,
      showText: options?.showText ?? true,
      showCancel: options?.showCancel ?? false,
      onCancel: options?.onCancel ?? null,
      intervalId,
    });
  },

  close: () => {
    const { intervalId } = get();
    if (intervalId) clearInterval(intervalId);
    set({
      isOpen: false,
      texts: ["Carregando..."],
      currentTextIndex: 0,
      showText: true,
      showCancel: false,
      onCancel: null,
      intervalId: null,
    });
  },
}));
