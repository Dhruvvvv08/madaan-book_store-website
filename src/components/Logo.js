import LogoMark from "./LogoMark";

export default function Logo({ inverted = false }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark inverted={inverted} className="size-12 shrink-0" />
      <span
        className={`font-display leading-none ${inverted ? "text-white" : "text-ink"}`}
      >
        <span className="block text-2xl font-extrabold leading-none tracking-tight">
          Madaan
        </span>
        <span className="mt-1 block text-[0.9375rem] font-semibold leading-none">
          Book Store
        </span>
      </span>
    </span>
  );
}
