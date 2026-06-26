import { Container, Reveal } from "@/app/ui";
import type { Product } from "@/app/features/products/types";

type ProductCategory = Product["category"];

const heroContent: Record<
    ProductCategory,
    {
        eyebrow: string;
        title: string;
        description: string;
        sectionClassName: string;
        eyebrowClassName: string;
        headingClassName: string;
        descriptionClassName: string;
    }
> = {
    classic: {
        eyebrow: "Catalogo Helmar's",
        title: "Productos clasicos para consumo diario y pedidos frecuentes.",
        description:
            "Esta vista concentra la linea tradicional de Helmar's, con formatos versatiles y sabores pensados para hogares, comercios y consumo constante.",
        sectionClassName:
            "section-pattern pattern-cacao-hero bg-[linear-gradient(135deg,#432918_0%,#61401d_48%,#472615_100%)] py-20 sm:py-24",
        eyebrowClassName: "text-[#fdefce]/70",
        headingClassName: "text-[#fdefce]",
        descriptionClassName: "text-[#fdefce]/80",
    },
    premium: {
        eyebrow: "By Helmar's Premium",
        title: "Una vista dedicada a la linea gourmet y sus presentaciones de mayor valor.",
        description:
            "Aqui se presenta la propuesta premium con una identidad mas intensa, enfocada en productos de cacao con perfil refinado y presencia visual mas exclusiva.",
        sectionClassName:
            "section-pattern pattern-cacao-panel bg-[linear-gradient(135deg,#22120b_0%,#3a2315_42%,#120b07_100%)] py-20 sm:py-24",
        eyebrowClassName: "text-[color:var(--color-premium-soft)]",
        headingClassName: "text-[color:var(--color-premium-light)]",
        descriptionClassName: "text-[color:var(--color-cream)]/82",
    },
};

export function ProductsHero({ category }: { category: ProductCategory }) {
    const content = heroContent[category];

    return (
        <section className={content.sectionClassName}>
            <Container className="max-w-5xl text-center">
                <Reveal enabled variant="section">
                    <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.35em] ${content.eyebrowClassName}`}>
                        {content.eyebrow}
                    </p>
                </Reveal>
                <Reveal enabled variant="section" delay={60}>
                    <h1 className={`font-traditional-display text-4xl leading-tight sm:text-5xl lg:text-6xl ${content.headingClassName}`}>
                        {content.title}
                    </h1>
                </Reveal>
                <Reveal enabled variant="section" delay={120}>
                    <p className={`mx-auto mt-6 max-w-3xl text-lg leading-relaxed ${content.descriptionClassName}`}>
                        {content.description}
                    </p>
                </Reveal>
            </Container>
        </section>
    );
}