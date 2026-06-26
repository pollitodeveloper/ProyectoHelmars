import type { Metadata } from "next";
import { ProductsPage } from "@/app/features/products/components/ProductsPage";

export const metadata: Metadata = {
    title: "By Helmar's Premium | Helmar's Industry",
    description: "Explora la linea gourmet By Helmar's Premium de Helmar's Industry.",
};

export default function PremiumProductsRoute() {
    return <ProductsPage category="premium" />;
}