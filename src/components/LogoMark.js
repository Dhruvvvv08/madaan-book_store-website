/**
 * The Madaan Book Store mark: an open book whose pages form an M, with a
 * pencil as the spine. Keep in step with src/app/icon.svg.
 */
export default function LogoMark({ inverted = false, className = "" }) {
  const page = inverted ? "#0f1c3f" : "#fff";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={inverted ? "#fff" : "#0f1c3f"} />
      <path d="M9 15 26 24V54L9 45Z" fill={page} />
      <path d="M55 15 38 24V54L55 45Z" fill={page} />
      <path d="M28.5 11a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2V43h-7Z" fill="#fbbc1d" />
      <path d="M28.5 45.5h7L32 56Z" fill="#fbbc1d" />
    </svg>
  );
}
