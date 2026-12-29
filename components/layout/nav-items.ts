export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const navItems: NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Experiência", href: "/#experiencia" },
  { label: "Sobre", href: "/sobre" },
  { label: "Contactos", href: "/contactos" },
];
