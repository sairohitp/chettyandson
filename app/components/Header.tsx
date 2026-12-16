import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { FIRM } from "~/content/firm";
import { toRoman } from "~/lib/format";
import { NAV, SITE, type NavGroup } from "~/lib/site";
import { Icon } from "./icons";

/** The original header: centred wordmark, a search icon that opens a rounded field, and a hover menu. */
export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setActiveMenu(null);
    setIsSearchVisible(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (isSearchVisible) searchInputRef.current?.focus();
  }, [isSearchVisible]);

  // Escape closes the menu and the search field; Ctrl or Cmd + K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setIsSearchVisible(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setActiveMenu(null);
        setIsSearchVisible(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setQuery("");
    setIsSearchVisible(false);
  };

  const menu = NAV.find((g) => g.label === activeMenu);

  return (
    <header className="w-full sticky top-0 bg-white/95 backdrop-blur-md z-50" onMouseLeave={() => setActiveMenu(null)}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:px-3 focus:py-2 text-base">
        Skip to content
      </a>
      <div className="max-w-body mx-auto px-6">
        <div className="relative flex items-center justify-center text-center py-4">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 h-full flex items-center">
            {isSearchVisible ? (
              <form role="search" onSubmit={handleSearch} className="flex items-center bg-white border border-gray-300 rounded-full shadow-sm">
                <label htmlFor="site-search" className="sr-only">
                  Search the site
                </label>
                <input
                  id="site-search"
                  ref={searchInputRef}
                  type="search"
                  placeholder="Search..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-4 pr-2 py-2 text-base w-56 max-w-[40vw] bg-transparent rounded-full focus:outline-none"
                />
                <button type="submit" className="px-2 text-gray-500 hover:text-black" aria-label="Submit search">
                  <Icon name="search" className="w-5 h-5" />
                </button>
                <button type="button" onClick={() => setIsSearchVisible(false)} className="pr-3 pl-1 text-gray-500 hover:text-black" aria-label="Close search">
                  <Icon name="x" className="w-5 h-5" />
                </button>
              </form>
            ) : (
              <button type="button" onClick={() => setIsSearchVisible(true)} className="text-gray-500 hover:text-black p-2" aria-label="Open search">
                <Icon name="search" className="w-6 h-6" />
              </button>
            )}
          </div>
          <div className="flex flex-col items-center">
            <Link to="/" className="text-gray-900 flex items-center gap-4" aria-label={`${SITE.name}, home`}>
              {/* The firm's emblem, engraved in the manner of a banknote. */}
              <img src={`${import.meta.env.BASE_URL}emblem-portrait.webp`} alt="" width={44} height={56} className="h-[4.6rem] md:h-[5.6rem] w-auto" />
              <div className="flex flex-col items-center">
                <h1 className="font-serif font-bold uppercase tracking-[0.1em] md:tracking-[0.16em] text-[1.9rem] md:text-[2.4rem] leading-none">{SITE.name}</h1>
                <span className="flex items-center gap-2 w-full mt-2 text-gray-500">
                  <span className="flex-grow border-t border-gray-400"></span>
                  <span className="engraved text-[0.95rem] tracking-[0.3em]">{FIRM.founded ? `EST. ${toRoman(FIRM.founded)}` : "MUMBAI"}</span>
                  <span className="flex-grow border-t border-gray-400"></span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
      <div className="w-full border-t-[3px] border-double border-gray-800 border-b border-b-gray-300">
        <div className="max-w-body mx-auto px-6">
          <nav aria-label="Main" className="flex items-center justify-center flex-wrap">
            {NAV.map((group) => (
              <Link
                key={group.label}
                to={group.path}
                prefetch="intent"
                onMouseEnter={() => {
                  setActiveMenu(group.label);
                  setIsSearchVisible(false);
                }}
                onFocus={() => setActiveMenu(group.label)}
                aria-expanded={activeMenu === group.label}
                className="engraved px-4 py-2.5 text-[1.05rem] text-gray-700 hover:text-black transition-colors duration-200"
              >
                {group.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
      {menu && (
        <div className="absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-l border-r border-gray-200">
          <div className="max-w-body mx-auto px-6 py-6">
            <SubMenu group={menu} />
          </div>
        </div>
      )}
    </header>
  );
}

const GRID_COLS = { 1: "", 2: "grid grid-cols-2 gap-x-8", 3: "grid grid-cols-3 gap-x-8", 4: "grid grid-cols-4 gap-x-8" } as const;

function SubMenu({ group }: { group: NavGroup }) {
  const cols = Math.min(group.columns.length, 4) as 1 | 2 | 3 | 4;
  return (
    <div className={GRID_COLS[cols]}>
      {group.columns.map((col) => (
        <div key={col.heading}>
          <h3 className="engraved text-[1.05rem] text-black rule-double pb-2 mb-3">{col.heading}</h3>
          <ul className="space-y-2 text-base">
            {col.pages.map((page) => (
              <li key={page.path}>
                <NavLink to={page.path} prefetch="intent" className="block py-1 text-gray-700 hover:text-black hover:underline text-left">
                  {page.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
