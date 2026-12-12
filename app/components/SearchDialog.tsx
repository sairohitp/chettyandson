import { useEffect, useRef, useState } from "react";
import { Form, Link, useFetcher } from "react-router";
import type { SearchHit } from "~/lib/search";

/** Compact search panel opened from the header or with Ctrl/Cmd+K. Results come from the /search loader. */
export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const fetcher = useFetcher<{ query: string; hits: SearchHit[] }>();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Debounced lookup against the server-side index.
  useEffect(() => {
    const q = query.trim();
    if (q.length < 2) return;
    const t = window.setTimeout(() => fetcher.load(`/search?q=${encodeURIComponent(q)}`), 160);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const hits = query.trim().length >= 2 && fetcher.data?.query === query.trim() ? fetcher.data.hits.slice(0, 8) : [];
  const searching = fetcher.state === "loading";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-0 mx-auto mt-[10vh] w-[min(36rem,calc(100vw-2rem))] max-w-none rounded-md border border-rule bg-paper p-0 text-ink shadow-[0_24px_48px_-24px_rgba(0,0,0,0.35)] backdrop:bg-ink/30"
      aria-label="Search"
    >
      <Form method="get" action="/search" onSubmit={onClose} className="flex items-center gap-3 border-b border-rule px-4">
        <label htmlFor="site-search" className="sr-only">
          Search the site
        </label>
        <input
          ref={inputRef}
          id="site-search"
          name="q"
          type="search"
          autoComplete="off"
          placeholder="Search pages, funds, companies, research"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-14 w-full bg-transparent text-base outline-none placeholder:text-faint"
        />
        <button type="button" onClick={onClose} className="shrink-0 rounded border border-rule px-1.5 py-0.5 text-xs text-faint hover:text-ink">
          Esc
        </button>
      </Form>
      <div className="max-h-[60vh] overflow-y-auto" aria-live="polite">
        {query.trim().length < 2 ? (
          <p className="px-4 py-5 text-sm text-muted">Type at least two letters. Press Enter for the full results page.</p>
        ) : hits.length > 0 ? (
          <ul className="py-2">
            {hits.map((hit) => (
              <li key={hit.path}>
                <Link to={hit.path} onClick={onClose} className="block px-4 py-2.5 hover:bg-wash focus:bg-wash focus:outline-none">
                  <span className="block font-semibold text-accent">{hit.title}</span>
                  <span className="block truncate text-sm text-muted">
                    {hit.section} · {hit.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 py-5 text-sm text-muted">{searching ? "Searching" : `No pages match "${query.trim()}".`}</p>
        )}
      </div>
    </dialog>
  );
}
