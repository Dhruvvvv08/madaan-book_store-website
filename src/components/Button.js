import Link from "next/link";

const styles = {
  sun: "bg-sun text-ink hover:bg-[#ffcb47]",
  navy: "bg-ink text-white hover:bg-navy",
  outline: "bg-white text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink",
};

/** Link styled as a button. External URLs open in a new tab. */
export default function Button({
  href,
  variant = "navy",
  icon: Icon,
  className = "",
  children,
}) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 font-semibold leading-tight transition duration-200 active:translate-y-px ${styles[variant]} ${className}`;
  const content = (
    <>
      {Icon && <Icon className="size-5 shrink-0" aria-hidden="true" />}
      {children}
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {content}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
