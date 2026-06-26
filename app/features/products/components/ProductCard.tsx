import Image from "next/image";
import { Product } from "@/app/features/products/types";
import { Reveal } from "@/app/ui";

type ProductCardProps = {
    product: Product;
    showAction?: boolean;
    revealDelay?: number;
    withHomeAnimations?: boolean;
    variant?: "classic" | "premium";
};

export function ProductCard({ product, revealDelay = 0, variant = "classic", withHomeAnimations = false }: ProductCardProps) {
    const isPremium = variant === "premium";
    const articleClassName = `overflow-hidden rounded-4xl border pb-8 text-center shadow-[0_10px_24px_rgba(0,0,0,0.08)] ${
        isPremium
            ? "border-(--color-premium-base)/25 bg-[linear-gradient(180deg,var(--color-brown-strong),var(--color-brand-deep))] text-(--color-cream)"
            : "border-white/10 bg-[linear-gradient(180deg,rgba(253,239,206,0.08),rgba(253,239,206,0.02))] text-[#fdefce]"
    }${withHomeAnimations ? " home-interactive-card" : ""}`;

    const cardContent = (
        <>
            <div
                className={`relative aspect-4/3 min-h-62.5 border-b ${
                    isPremium
                        ? "border-(--color-premium-base)/20 bg-[radial-gradient(circle_at_top,rgba(255,215,124,0.22),transparent_55%)]"
                        : "border-white/10 bg-[radial-gradient(circle_at_top,rgba(253,239,206,0.14),transparent_60%)]"
                }`}
                style={{ position: "relative" }}
            >
                <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="object-contain p-4"
                />
            </div>
            <h2 className={`mx-5 mt-5 text-3xl font-semibold ${isPremium ? "text-(--color-premium-light)" : "text-black"}`}>
                {product.name}
            </h2>
            <p className={`mx-5 mt-3 text-sm leading-relaxed ${isPremium ? "text-(--color-cream)/78" : "text-black/72"}`}>
                {product.description}
            </p>
            <p className={`mt-4 text-2xl font-extrabold ${isPremium ? "text-(--color-premium-glow)" : "text-black"}`}>
                {product.priceUsd}
            </p>
        </>
    );

    if (withHomeAnimations) {
        return (
            <Reveal enabled as="article" variant="card" delay={revealDelay} className={articleClassName}>
                {cardContent}
            </Reveal>
        );
    }

    return (
        <article className={articleClassName}>{cardContent}</article>
    );
}