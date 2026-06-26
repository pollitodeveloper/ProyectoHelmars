export type Product = {
    name: string;
    description: string;
    priceUsd: string;
    image: string;
    alt: string;
    category: "classic" | "premium";
};