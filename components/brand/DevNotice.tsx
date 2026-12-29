"use client";

import { useState } from "react";
import { CircleAlert, X } from "lucide-react";
import { MENU_CONFIRMED } from "@/lib/menu";
import { siteConfig } from "@/lib/site";

/**
 * Aviso visível APENAS em desenvolvimento. Lista o que ainda falta confirmar
 * antes de publicar. Em produção não renderiza nada — mas os dados não
 * confirmados nunca são apresentados como oficiais (preços "Sob consulta",
 * imagens marcadas como provisórias).
 */
export function DevNotice() {
  const [open, setOpen] = useState(true);
  if (process.env.NODE_ENV !== "development" || !open) return null;

  const pending = [
    !MENU_CONFIRMED && "Pratos e preços do menu por confirmar",
    "Horários por confirmar (fontes públicas divergem)",
    !siteConfig.whatsappConfirmed && "Número de WhatsApp por validar",
    !siteConfig.deliveryConfirmed && "Serviço de entrega por confirmar",
    "Logótipo oficial em falta",
    "Personagem ilustrada original em falta",
    "Fotografia real do espaço (fachada e salas) por tirar",
    "Fotografia real dos pratos por tirar (imagens atuais são geradas)",
  ].filter(Boolean) as string[];

  return (
    <aside
      role="note"
      aria-label="Dados por confirmar"
      className="border-b border-ember/30 bg-ember/10"
    >
      <div className="container-editorial flex items-start gap-4 py-3.5">
        <CircleAlert size={18} className="mt-0.5 shrink-0 text-ember" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ember">
            Ambiente de desenvolvimento — conteúdo provisório
          </p>
          <p className="mt-1 text-[0.7rem] leading-relaxed text-muted">
            {pending.slice(0, 4).join(" · ")}
            {pending.length > 4 ? ` · +${pending.length - 4} itens` : ""}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Dispensar aviso de desenvolvimento"
          className="shrink-0 text-warmwhite/40 transition hover:text-warmwhite"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
