import Image from "next/image";
import CategoryCard from "@/components/CategoryCard";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";
import LocationSection from "@/components/LocationSection";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import Testimonials from "@/components/Testimonials";
import WhyChoose from "@/components/WhyChoose";
import Button from "@/components/Button";
import { categories } from "@/data/categories";
import { featuredProducts } from "@/data/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Madaan Book Store | Books & Stationery in Jangpura, Delhi",
  description:
    "Neighbourhood book and stationery store in Shiv Market, Bhogal, Jangpura. School supplies, office stationery, notebooks, pens, art materials and books.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading title="Shop by category">
            Start with what you need. Each section lists the usual items and a
            few tips for choosing.
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.title} category={category} />
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />

      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading title="Featured products">
            Everyday items people come to a stationer for. Call or message us
            for current brands, prices and stock.
          </SectionHeading>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink">
        <div className="container-page grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
            <Image
              src="/images/pencils-scattered.jpg"
              alt="Coloured pencils scattered across a white surface"
              fill
              sizes="(min-width: 1280px) 570px, (min-width: 1024px) 45vw, 92vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.75rem]">
              About Madaan Book Store
            </h2>
            <p className="mt-5 max-w-[54ch] text-lg text-white/85">
              Madaan Book Store is a book and stationery shop in Shiv Market,
              on Masjid Road in Bhogal. It serves the students, families and
              workplaces of Jangpura and the streets around it.
            </p>
            <p className="mt-4 max-w-[54ch] text-lg text-white/85">
              The range runs from a first pencil to a full office restock, with
              books and art materials in between.
            </p>
            <Button href="/about" variant="sun" className="mt-8">
              More about the shop
            </Button>
          </div>
        </div>
      </section>

      <LocationSection />
      <Testimonials />
      <FAQ />
      <ContactSection />
    </>
  );
}
