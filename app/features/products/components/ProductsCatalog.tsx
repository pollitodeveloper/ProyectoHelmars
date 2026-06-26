import { products } from "@/app/features/products/data/products";
import { ProductCard } from "@/app/features/products/components/ProductCard";
import type { Product } from "@/app/features/products/types";
import { Container, Reveal } from "@/app/ui";

type ProductCategory = Product["category"];

const productSections: Record<
    ProductCategory,
    {
        eyebrow: string;
        title: string;
        description: string;
        sectionClassName: string;
        panelClassName: string;
        headingClassName: string;
        eyebrowClassName: string;
        descriptionClassName: string;
    }
> = {
    classic: {
        eyebrow: "Linea Tradicional",
        title: "Productos clasicos",
        description:
            "Sabores cotidianos y presentaciones versatiles para hogares, comercios y pedidos recurrentes.",
        sectionClassName: "bg-[linear-gradient(180deg,var(--color-surface)_0%,#f7e2bb_100%)] text-[color:var(--color-brand-deep)]",
        panelClassName: "border-[#c08552]/20 bg-white/40",
        headingClassName: "text-[color:var(--color-brand-deep)]",
        eyebrowClassName: "text-[#61401d]/70",
        descriptionClassName: "text-[#472615]/78",
    },
    premium: {
        eyebrow: "Linea Gourmet",
        title: "By Helmar's Premium",
        description:
            "Una seleccion mas intensa y refinada, con presencia visual oscura y acentos dorados para destacar su caracter gourmet.",
        sectionClassName:
            "pattern-cacao-panel bg-[linear-gradient(180deg,var(--color-brown-strong)_0%,var(--color-brand-deep)_55%,#1a120c_100%)] text-[color:var(--color-cream)]",
        panelClassName: "border-[color:var(--color-premium-base)]/20 bg-white/4",
        headingClassName: "text-[color:var(--color-premium-light)]",
        eyebrowClassName: "text-[color:var(--color-premium-soft)]",
        descriptionClassName: "text-[color:var(--color-cream)]/78",
    },
};

export function ProductsCatalog({ category }: { category: ProductCategory }) {
    const section = productSections[category];
    const sectionProducts = products.filter((product) => product.category === category);

    return (
        <section className={`section-pattern pattern-cacao-products scroll-mt-32 py-20 ${section.sectionClassName}`}>
            <Container>
                <Reveal
                    enabled
                    as="div"
                    motion="fade-scale"
                    className={`home-interactive-card mb-12 rounded-4xl border p-8 text-center shadow-[0_25px_60px_-40px_rgba(0,0,0,0.55)] ${section.panelClassName}`}
                >
                    <p className={`text-xs font-semibold uppercase tracking-[0.35em] ${section.eyebrowClassName}`}>
                        {section.eyebrow}
                    </p>
                    <h2 className={`mt-4 font-traditional-display text-4xl sm:text-5xl ${section.headingClassName}`}>
                        {section.title}
                    </h2>
                    <p className={`mx-auto mt-5 max-w-3xl text-lg leading-relaxed ${section.descriptionClassName}`}>
                        {section.description}
                    </p>
                </Reveal>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
                    {sectionProducts.map((product, index) => (
                        <ProductCard
                            key={product.name}
                            product={product}
                            variant={category}
                            revealDelay={index * 80}
                            withHomeAnimations
                        />
                    ))}
                </div>
            </Container>
        </section>
    );
}