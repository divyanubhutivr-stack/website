"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * Animated pop-up built on the native <dialog>: Esc closes it, focus stays inside, the page behind is inert.
 * On phones it slides up as a bottom sheet; from sm up it scales in centred.
 */
export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    if (!open) document.documentElement.style.overflow = "";
  }, [open]);

  useEffect(() => () => { document.documentElement.style.overflow = ""; }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()} // click on the backdrop
      aria-label={title}
      className={`modal m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-hidden rounded-t-[2rem] bg-cream p-0 text-ink shadow-2xl backdrop:bg-plum-900/70 backdrop:backdrop-blur-sm sm:m-auto sm:max-h-[88vh] sm:rounded-[2rem] ${wide ? "sm:max-w-3xl" : "sm:max-w-2xl"}`}
    >
      {open && (
        <div className="flex max-h-[inherit] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-plum-100 px-6 py-4 sm:px-8">
            <p className="font-display text-lg font-semibold text-plum-700">{title}</p>
            <button onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-plum-600 hover:bg-plum-50">
              <X size={20} />
            </button>
          </div>
          <div className="overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 sm:py-8">{children}</div>
        </div>
      )}
    </dialog>
  );
}
