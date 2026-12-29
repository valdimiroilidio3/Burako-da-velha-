import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { Identity } from "@/components/sections/Identity";
import { Experience } from "@/components/sections/Experience";
import { CtaBand } from "@/components/sections/CtaBand";
import { DevNotice } from "@/components/brand/DevNotice";

export const metadata: Metadata = {
  title: `${"Burako da Velha"} — Restaurante, Padaria e Pastelaria na Matola`,
  description:
    "Restaurante, padaria, pastelaria e esplanada na EN4, Matola. Menu digital, pedidos por WhatsApp e reservas.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <DevNotice />
      <Hero />
      <Identity />
      <Highlights />
      <Experience />
      <CtaBand />
    </>
  );
}
