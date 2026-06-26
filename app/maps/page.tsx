import type { Metadata } from "next";
import { MapsPage } from "@/app/features/maps/components/MapsPage";

export const metadata: Metadata = {
    title: "Puntos de venta | Helmar's Industry",
    description: "Ubica los puntos de venta de Helmar's Industry en Managua.",
};

export default function MapsRoute() {
    return <MapsPage />;
}