"use client";

import { useLoadingStore } from "@/app/stores/loading";
import { AnimatePresence, motion } from "framer-motion";

export function LoadingModal() {
  const { isOpen, texts, currentTextIndex, showText, showCancel, onCancel, close } =
    useLoadingStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="flex flex-col items-center gap-5 rounded-2xl bg-white p-8 shadow-2xl dark:bg-zinc-900"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            {/* Spinner */}
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-800 dark:border-zinc-700 dark:border-t-zinc-200" />

            {showText && (
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentTextIndex}
                  className="max-w-xs text-center text-sm text-zinc-600 dark:text-zinc-400"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  {texts[currentTextIndex]}
                </motion.p>
              </AnimatePresence>
            )}

            {showCancel && (
              <button
                onClick={() => {
                  onCancel?.();
                  close();
                }}
                className="mt-1 cursor-pointer rounded-lg px-4 py-1.5 text-sm text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
              >
                Cancelar
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
