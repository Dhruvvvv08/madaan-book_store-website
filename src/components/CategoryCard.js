import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CategoryCard({ category }) {
  const { title, description, href, image, alt, wide, position } = category;
  return (
    <article
      className={`group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-2xl bg-ink p-6 lg:min-h-88 ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-3/4 overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes={
            wide
              ? "(min-width: 1280px) 620px, (min-width: 640px) 92vw, 92vw"
              : "(min-width: 1024px) 300px, (min-width: 640px) 46vw, 92vw"
          }
          className={`object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105 ${position ?? ""}`}
        />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-ink from-10% to-transparent" />
      </div>
      <h3 className="text-2xl font-bold leading-tight text-white">
        <Link
          href={href}
          className="rounded-2xl after:absolute after:inset-0 after:content-['']"
        >
          {title}
        </Link>
      </h3>
      <p className="mt-2 flex items-end justify-between gap-4 text-base leading-snug text-white/90">
        {description}
        <ArrowRight
          className="size-6 shrink-0 text-sun transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </p>
    </article>
  );
}
