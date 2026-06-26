import { NavItem } from "../types";

export const navItems: NavItem[] = [
    { href: "/", label: "Inicio" },
    {
        href: "/products",
        label: "Productos",
        children: [
            {
                href: "/products",
                label: "Productos Clasicos",
                description: "Linea tradicional para consumo diario y volumen.",
            },
            {
                href: "/products/premium",
                label: "By Helmar's Premium",
                description: "Propuesta gourmet con perfil mas selecto.",
            },
        ],
    },
    { href: "/about", label: "Sobre Nosotros" },
    // { href: "/contact", label: "Contacto" },
    { href: "/maps", label: "Puntos de ventas" },
];