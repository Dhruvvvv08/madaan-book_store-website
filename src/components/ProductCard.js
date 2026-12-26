import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product }) {
  const { name, note, category, href, image, alt } = product;
  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-mist">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 290px, (min-width: 1024px) 23vw, 46vw"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </div>
      <p className="mt-4 text-sm text-body">{category}</p>
      <h3 className="mt-0.5 text-lg font-bold leading-snug sm:text-xl">
        <Link
          href={href}
          className="decoration-sun decoration-[3px] underline-offset-4 after:absolute after:inset-0 after:content-[''] group-hover:underline"
        >
          {name}
        </Link>
      </h3>
      <p className="mt-1 text-base leading-snug">{note}</p>
    </article>
  );
}
