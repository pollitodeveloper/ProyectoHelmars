import type { Metadata } from "next";
import { AboutPage } from "@/app/features/about/components/AboutPage";

export const metadata: Metadata = {
    title: "Nosotros | Helmar's Industry",
    description: "Conoce la historia, mision y vision de Helmar's Industry.",
};

export default function AboutRoute() {
    return <AboutPage />;
}