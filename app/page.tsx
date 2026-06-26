import { AboutPreview } from "@/app/features/about/components/AboutPreview";
import { ContactPreview } from "@/app/features/contact/components/ContactPreview";
import { GalleryPreview } from "@/app/features/gallery/components/GalleryPreview";
import { MapsPreview } from "@/app/features/maps";
import { ProductsPreview } from "@/app/features/products/components/ProductsPreview";

export default function Home() {
  return (
    <main>
      <AboutPreview />
      <GalleryPreview />
      <ContactPreview />
      <MapsPreview />
      <ProductsPreview />
    </main>
  );
}
