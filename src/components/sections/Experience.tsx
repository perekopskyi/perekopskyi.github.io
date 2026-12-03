import { ArrowUpRight, ChevronDown } from "lucide-react";
import { certifications, education, publishedRoles } from "../../data/experience.ts";
import { monthYear } from "../../lib/dates.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

interface ListProps {
  title: string;
  items: string[];
}

const List = ({ title, items }: ListProps) => {
  if (items.length === 0) {
    return null;
  }
  return (
    <>
      <h4 className="mt-6 text-xs tracking-[0.16em] text-muted uppercase">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-sm leading-relaxed text-ink">
            <span aria-hidden="true" className="text-muted">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </>
  );
};

/** The job's scope is secondary to outcomes, so it starts collapsed. Native <details> needs no JS. */
const Scope = ({ items }: { items: string[] }) => {
  if (items.length === 0) {
    return null;
  }
  return (
    <details className="group/scope mt-4">
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-xs tracking-[0.16em] text-muted uppercase hover:text-ink [&::-webkit-details-marker]:hidden">
        <span className="group-open/scope:hidden">Show scope</span>
        <span className="hidden group-open/scope:inline">Hide scope</span>
        <ChevronDown className="size-4 transition-transform group-open/scope:rotate-180" aria-hidden="true" />
      </summary>
      <ul className="mt-1 space-y-2">
        {items.map((item) => (
          <li key={item} className="grid grid-cols-[1rem_1fr] gap-2 text-sm leading-relaxed text-ink">
            <span aria-hidden="true" className="text-muted">
              —
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </details>
  );
};

export const Experience = () => {
  const roles = publishedRoles();

  if (roles.length === 0) {
    return null;
  }

  return (
    <section id="experience" className="border-t border-line py-20 md:py-28">
      <PageContainer>
        <SectionHeading index="02" title="Experience" />
        <ol className="border-l border-line">
          {roles.map((role) => (
            <li key={role.id} className="relative pb-14 pl-8 last:pb-0">
              <span className="absolute top-2 -left-1 size-2 bg-ink" aria-hidden="true" />
              <Reveal>
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  {role.period}
                  {role.location ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      {role.location}
                    </>
                  ) : null}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-[520] tracking-tight text-ink">
                  {role.company}
                </h3>
                <p className="mt-1 text-muted">{role.position}</p>
                {role.description ? (
                  <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-ink">{role.description}</p>
                ) : null}
                <div className="max-w-2xl">
                  <List title="Outcomes" items={role.achievements} />
                  <Scope items={role.responsibilities} />
                </div>
                {role.technologies.length > 0 ? (
                  <p className="mt-6 text-sm text-muted">{role.technologies.join(" · ")}</p>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
        {education.length > 0 || certifications.length > 0 ? (
          <div className="mt-16 space-y-12 border-t border-line pt-8">
            <Education />
            <Certifications />
          </div>
        ) : null}
      </PageContainer>
    </section>
  );
};

const Education = () => {
  if (education.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-xs tracking-[0.16em] text-muted uppercase">Education</h3>
      <ul className="mt-4 space-y-4">
        {education.map((item) => (
          <li key={item.id}>
            <p className="font-serif text-xl font-[520] tracking-tight text-ink">{item.institution}</p>
            <p className="text-sm text-muted">
              {item.degree}
              <span aria-hidden="true"> · </span>
              {item.period}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

/** Each course name links to the issuer's public verification page. */
const Certifications = () => {
  if (certifications.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-xs tracking-[0.16em] text-muted uppercase">Certifications</h3>
      <ul className="mt-2 space-y-2">
        {certifications.map((item) => (
          <li key={item.id}>
            {/* Inline-block, not flex, so a wrapped name keeps the arrow after its last
                word; py-2 keeps a one-line name's touch target at 44px. */}
            <a
              href={item.verifyUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-block py-2 text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
            >
              {item.name}
              <ArrowUpRight className="ml-1 inline size-4 align-[-0.125em]" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <p className="text-sm text-muted">
              {item.issuer}
              <span aria-hidden="true"> · </span>
              <time dateTime={item.completed}>{monthYear(item.completed)}</time>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
