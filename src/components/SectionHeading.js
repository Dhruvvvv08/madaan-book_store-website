export default function SectionHeading({ title, children, className = "" }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-[2.75rem]">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg">{children}</p>}
    </div>
  );
}
