import type { Metadata } from "next";
import { ContactPage } from "@/app/features/contact/components/ContactPage";

export const metadata: Metadata = {
    title: "Contacto | Helmar's Industry",
    description: "Contacta a Helmar's Industry para pedidos, consultas y disponibilidad.",
};

export default function ContactRoute() {
    return <ContactPage />;
}