"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** "center" = modal, "right" = gaveta lateral. */
  placement?: "center" | "right";
  describedById?: string;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

/**
 * Diálogo acessível: role dialog, aria-modal, bloqueio de scroll,
 * fecho por ESC, foco devolvido ao gatilho e armadilha de foco.
 */
export function Overlay({
  open,
  onClose,
  title,
  children,
  placement = "center",
  describedById,
}: OverlayProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const restoreFocusTo = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (open) {
      restoreFocusTo.current = document.activeElement as HTMLElement | null;
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => {
        const first = panelRef.current?.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus();
      }, 60);
      return () => {
        document.body.style.overflow = prev;
        window.clearTimeout(t);
        restoreFocusTo.current?.focus?.();
      };
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key === "Tab") {
        const panel = panelRef.current;
        if (!panel) return;
        const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => el.offsetParent !== null
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const panelMotion =
    placement === "right"
      ? {
          initial: { x: reduce ? 0 : "100%" },
          animate: { x: 0 },
          exit: { x: reduce ? 0 : "100%" },
        }
      : {
          initial: { opacity: 0, y: reduce ? 0 : 24, scale: reduce ? 1 : 0.98 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: reduce ? 0 : 16, scale: reduce ? 1 : 0.99 },
        };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[90] flex"
          style={
            placement === "right" ? { justifyContent: "flex-end" } : { alignItems: "center", justifyContent: "center" }
          }
        >
          <motion.div
            className="absolute inset-0 bg-charcoal-950/80 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.28 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            aria-describedby={describedById}
            {...panelMotion}
            transition={{
              type: "spring",
              stiffness: reduce ? 1000 : 300,
              damping: reduce ? 100 : 32,
              mass: 0.9,
            }}
            className={[
              "relative bg-charcoal-900 border border-warmwhite/12 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85)]",
              placement === "right"
                ? "h-full w-full max-w-[27rem] overflow-y-auto rounded-l-3xl"
                : "m-4 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl sm:rounded-3xl",
            ].join(" ")}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-warmwhite/12 bg-charcoal-950/70 text-warmwhite/70 transition hover:border-ember hover:text-ember"
            >
              <X size={18} aria-hidden="true" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
