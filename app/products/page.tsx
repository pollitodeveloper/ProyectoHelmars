import type { Metadata } from "next";
import { ProductsPage } from "@/app/features/products/components/ProductsPage";

export const metadata: Metadata = {
    title: "Productos Clasicos | Helmar's Industry",
    description: "Explora la linea clasica de productos artesanales de cacao de Helmar's Industry.",
};

export default function ProductsRoute() {
    return <ProductsPage category="classic" />;
}