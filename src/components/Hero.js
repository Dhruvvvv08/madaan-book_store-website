import Image from "next/image";
import { ArrowRight, Navigation } from "lucide-react";
import { directionsUrl } from "@/data/business";
import Button from "./Button";
import NotebookLabel from "./NotebookLabel";

export default function Hero() {
  return (
    <section className="ruled relative overflow-hidden border-b border-rule">
      <div className="container-page grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <h1 className="max-w-[14ch] text-4xl font-extrabold min-[375px]:text-[2.6rem] leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
            Your Neighbourhood Book &amp; Stationery Store in{" "}
            <span className="bg-[linear-gradient(transparent_62%,var(--color-sun)_62%,var(--color-sun)_92%,transparent_92%)]">
              Jangpura
            </span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg sm:text-xl">
            Books, notebooks, pens, art materials and office supplies, all at
            one shop in Shiv Market, Bhogal.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/stationery" variant="sun" icon={ArrowRight}>
              Explore Products
            </Button>
            <Button href={directionsUrl} variant="outline" icon={Navigation}>
              Get Directions
            </Button>
          </div>
        </div>

        <div className="relative pb-24 sm:pb-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist lg:aspect-[5/5]">
            <Image
              src="/images/coloured-pencils-row.jpg"
              alt="Row of sharpened coloured pencils standing upright against a white background"
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 590px, (min-width: 1024px) 46vw, 92vw"
              className="object-cover"
            />
          </div>
          <NotebookLabel className="absolute bottom-0 left-4 right-4 -rotate-2 sm:right-auto sm:w-96 lg:-left-8" />
        </div>
      </div>
    </section>
  );
}
