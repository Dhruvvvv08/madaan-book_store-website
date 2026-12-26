import Button from "@/components/Button";

export const metadata = {
  title: "Page not found | Madaan Book Store",
};

export default function NotFound() {
  return (
    <section className="ruled">
      <div className="container-page py-24 lg:py-36">
        <h1 className="max-w-[16ch] text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
          This page isn&rsquo;t on our shelves
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg">
          The link may be old or mistyped. Try the stationery and book pages, or
          start again from the homepage.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="sun">Go to homepage</Button>
          <Button href="/stationery" variant="outline">See stationery</Button>
          <Button href="/books" variant="outline">See books</Button>
        </div>
      </div>
    </section>
  );
}
