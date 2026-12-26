import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHeader({ label, path, heading, intro, image, alt, children }) {
  return (
    <section className="ruled border-b border-rule">
      <div
        className={`container-page py-10 lg:py-14 ${
          image ? "grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16" : ""
        }`}
      >
        <div>
          <Breadcrumbs items={[{ label, href: path }]} />
          <h1 className="mt-6 max-w-[17ch] text-[2.5rem] font-extrabold leading-[1.06] tracking-tight sm:text-6xl">
            {heading}
          </h1>
          <p className="mt-5 max-w-[54ch] text-lg">{intro}</p>
          {children}
        </div>
        {image && (
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-mist lg:aspect-[5/4]">
            <Image
              src={image}
              alt={alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1280px) 530px, (min-width: 1024px) 42vw, 92vw"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
