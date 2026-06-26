import { products } from "@/app/features/products/data/products";
import { ProductCard } from "@/app/features/products/components/ProductCard";
import { Container, Reveal, SectionTitle } from "@/app/ui";

export function ProductsPreview() {
    return (
        <section className="section-pattern pattern-cacao-products bg-white py-20">
        {/* <section className="section-pattern pattern-cacao-products bg-[linear-gradient(180deg,#472615_0%,#5a3819_100%)] py-20"> */}
            <Container>
                <Reveal enabled variant="section">
                    <SectionTitle>Productos destacados</SectionTitle>
                </Reveal>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {products.slice(0, 3).map((product, index) => (
                        <ProductCard key={product.name} product={product} showAction={false} revealDelay={index * 80} withHomeAnimations />
                    ))}
                </div>
                {/* <div className="mt-10 text-center">
                    <Link
                        href="/products"
                        className="inline-flex rounded-full border border-[#c08552] px-7 py-3 text-sm font-semibold text-[#000] transition hover:bg-[#c08552] hover:text-[#2a160d]"
                    >
                        Ver catalogo completo
                    </Link>
                </div> */}
            </Container>
        </section>
    );
}