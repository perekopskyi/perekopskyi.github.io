import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent } from "react";
import { publishedRoles } from "../../data/experience.ts";
import { site } from "../../data/site.ts";
import { useActiveSection } from "../../hooks/useActiveSection.ts";
import { ThemeToggle } from "../ui/ThemeToggle.tsx";

// Built once from static data, so the list is stable across renders.
// Section links point at "/" with a hash, so they also work from a project page.
const links = [
  { id: "about", label: "About" },
  ...(publishedRoles().length > 0 ? [{ id: "experience", label: "Experience" }] : []),
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
const sectionIds = links.map((link) => link.id);

export const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  const activeId = useActiveSection(sectionIds, pathname);
  const navigate = useNavigate();

  // A plain <a href="/#id"> navigated by the router: client-side from any page,
  // and aria-current stays ours (Link would mark every "/" link as the current page).
  const goToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false);
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void navigate({ to: "/", hash: id });
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-16 w-full max-w-280 items-center justify-between px-6 md:px-10">
        <div className="flex min-w-0 items-baseline gap-4">
          <Link to="/" hash="top" className="truncate font-serif text-xl tracking-tight text-ink">
            {site.fullName}
          </Link>
          <p className="hidden text-xs tracking-[0.14em] text-muted uppercase lg:block">
            {site.role}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1 md:gap-4">
          <button
            type="button"
            className="min-h-11 px-1 text-sm text-ink md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav
            id="site-nav"
            aria-label="Sections"
            className={
              open
                ? "menu-in absolute inset-x-0 top-16 border-b border-line bg-paper px-6 py-4 md:static md:inset-auto md:animate-none md:border-0 md:p-0"
                : "hidden md:block"
            }
          >
            <ul className="flex flex-col md:flex-row md:gap-8">
              {links.map((link) => {
                // The current section is marked by an underline and aria-current, not by colour alone.
                const active = link.id === activeId;
                return (
                  <li key={link.id}>
                    <a
                      href={`/#${link.id}`}
                      aria-current={active ? "true" : undefined}
                      className={`inline-flex min-h-11 items-center text-sm text-ink underline-offset-4 ${
                        active ? "underline decoration-2" : "hover:underline"
                      }`}
                      onClick={(event) => goToSection(event, link.id)}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
          <span className="hidden h-4 w-px bg-line md:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
