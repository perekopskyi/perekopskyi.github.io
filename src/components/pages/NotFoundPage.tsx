import { Link } from "@tanstack/react-router";
import { PageContainer } from "../layout/PageContainer.tsx";

export const NotFoundPage = () => {
  return (
    <section className="py-24 md:py-32">
      <PageContainer>
        <p className="text-xs tracking-[0.16em] text-muted uppercase">404</p>
        <h1
          tabIndex={-1}
          className="mt-3 font-serif text-4xl font-[520] tracking-tight text-ink outline-none md:text-5xl"
        >
          Page not found
        </h1>
        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-ink">
          This address does not lead anywhere on the site.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center text-sm text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          Go to the home page
        </Link>
      </PageContainer>
    </section>
  );
};
