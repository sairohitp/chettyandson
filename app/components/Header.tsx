import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { FIRM } from "~/content/firm";
import { NAV, SITE, type NavGroup } from "~/lib/site";
import { SearchDialog } from "./SearchDialog";

export function Header() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const hoverTimer = useRef<number | undefined>(undefined);
  const location = useLocation();
  const panelId = useId();

  // Close everything on navigation.
  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  // Escape closes the menu; Ctrl/Cmd+K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const hoverOpen = (label: string) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(label), 90);
  };
  const hoverClose = () => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(null), 150);
  };

  const active = NAV.find((g) => g.label === open);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/85" onMouseLeave={hoverClose}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="mx-auto grid max-w-page grid-cols-[1fr_auto_1fr] items-center px-4 py-4 sm:px-6 md:py-5">
        <div className="flex items-center">
          <button
            type="button"
            className="-ml-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <MenuGlyph open={mobileOpen} />
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        <Link to="/" className="text-center leading-none" aria-label={`${SITE.name}, home`}>
          <span className="block text-[1.375rem] font-bold tracking-[-0.02em] md:text-2xl">{SITE.name}</span>
          <span className="mt-1.5 block text-xs tracking-[0.18em] text-muted">{FIRM.founded ? `EST. ${FIRM.founded}` : "MUMBAI"}</span>
        </Link>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="-mr-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm text-muted hover:text-ink"
            aria-label="Search the site"
          >
            <SearchGlyph />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden rounded border border-rule px-1.5 py-0.5 font-sans text-xs text-faint lg:inline">Ctrl K</kbd>
          </button>
        </div>
      </div>

      {/* Desktop navigation */}
      <nav aria-label="Main" className="hidden border-t border-rule md:block">
        <ul className="mx-auto flex max-w-page items-center justify-center px-6">
          {NAV.map((group) => (
            <li key={group.label} onMouseEnter={() => hoverOpen(group.label)}>
              <button
                type="button"
                className={`px-3 py-3 text-[0.9375rem] transition-colors ${open === group.label ? "text-ink" : "text-muted hover:text-ink"}`}
                aria-expanded={open === group.label}
                aria-controls={panelId}
                onClick={() => setOpen((cur) => (cur === group.label ? null : group.label))}
              >
                {group.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {active && (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full hidden border-b border-rule bg-paper shadow-[0_12px_24px_-16px_rgba(0,0,0,0.18)] md:block"
          onMouseEnter={() => window.clearTimeout(hoverTimer.current)}
        >
          <MegaPanel group={active} />
        </div>
      )}

      {/* Mobile navigation */}
      {mobileOpen && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-4.75rem)] overflow-y-auto border-t border-rule bg-paper md:hidden">
          <nav aria-label="Main" className="px-4 pb-16 pt-2">
            {NAV.map((group) => (
              <details key={group.label} className="group border-b border-rule">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
                  {group.label}
                  <span aria-hidden="true" className="text-xl font-normal text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                {group.columns.map((col) => (
                  <div key={col.heading} className="pb-4">
                    {group.columns.length > 1 && <p className="pb-1 text-sm text-muted">{col.heading}</p>}
                    <ul>
                      {col.pages.map((page) => (
                        <li key={page.path}>
                          <NavLink to={page.path} className="flex min-h-11 items-center text-accent aria-[current=page]:font-semibold">
                            {page.title}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </details>
            ))}
          </nav>
        </div>
      )}

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

function MegaPanel({ group }: { group: NavGroup }) {
  const cols = group.columns.length;
  return (
    <div className="mx-auto max-w-page px-6 py-7">
      <div className={`grid gap-x-12 gap-y-6 ${cols === 4 ? "grid-cols-4" : cols === 3 ? "grid-cols-3" : cols === 2 ? "grid-cols-2" : "grid-cols-1"} ${cols === 1 ? "max-w-sm" : ""} mx-auto w-fit`}>
        {group.columns.map((col) => (
          <div key={col.heading} className="min-w-52">
            <p className="mb-3 border-b border-rule pb-2 text-sm font-bold">{col.heading}</p>
            <ul className="space-y-1.5">
              {col.pages.map((page) => (
                <li key={page.path}>
                  <NavLink to={page.path} prefetch="intent" className="block py-0.5 text-[0.9375rem] text-ink/85 hover:text-accent hover:underline aria-[current=page]:font-semibold aria-[current=page]:text-accent">
                    {page.title}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function SearchGlyph() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
      {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}
