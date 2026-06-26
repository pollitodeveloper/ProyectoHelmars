import type { Product } from "../types";
import { ProductsCatalog } from "./ProductsCatalog";
import { ProductsHero } from "./ProductsHero";

export function ProductsPage({ category }: { category: Product["category"] }) {
    return (
        <main>
            <ProductsHero category={category} />
            <ProductsCatalog category={category} />
        </main>
    );
}