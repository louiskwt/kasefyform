import { useEffect, useMemo, useRef, useState } from "react";
import {
  DISTRICT_GROUPS,
  MODES,
  displayMulti,
  listingIncludesDistrict,
  listingIncludesMode,
  type PublicListing,
} from "../models/listing";
import { copy } from "../copy/zh-HK";
import { ListingRow } from "./ListingRow";
import { IconFilter, IconSearch, IconSpinner } from "./icons";

const PAGE_SIZE = 5;
/** Brief minimum so the loading indicator is visible without feeling sluggish. */
const LOAD_MORE_MIN_MS = 280;

type TypeFilter = "all" | "student" | "tutor";

function clearScheduledLoad(ref: { current: ReturnType<typeof setTimeout> | null }) {
  if (ref.current) {
    clearTimeout(ref.current);
    ref.current = null;
  }
}

export function Directory({ listings }: { listings: PublicListing[] }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<TypeFilter>("all");
  const [mode, setMode] = useState("all");
  const [district, setDistrict] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loadingMore, setLoadingMore] = useState(false);
  const [fadeFromIndex, setFadeFromIndex] = useState(Number.POSITIVE_INFINITY);
  const [prevFilterKey, setPrevFilterKey] = useState("");
  const sentinelRef = useRef<HTMLDivElement>(null);
  const loadTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadingMoreRef = useRef(false);
  const visibleCountRef = useRef(visibleCount);
  const filteredLengthRef = useRef(0);

  visibleCountRef.current = visibleCount;

  const q = query.trim().toLowerCase();
  const filterKey = `${q}\0${type}\0${mode}\0${district}`;
  const filterActive = mode !== "all" || district !== "all";

  if (filterKey !== prevFilterKey) {
    setPrevFilterKey(filterKey);
    setVisibleCount(PAGE_SIZE);
    setFadeFromIndex(Number.POSITIVE_INFINITY);
    clearScheduledLoad(loadTimeoutRef);
    loadingMoreRef.current = false;
    setLoadingMore(false);
  }

  const filtered = useMemo(() => {
    return listings.filter((listing) => {
      if (type === "student" && listing.type !== "student") return false;
      if (type === "tutor" && listing.type === "student") return false;
      if (mode !== "all" && !listingIncludesMode(listing.mode, mode)) return false;
      if (district !== "all" && !listingIncludesDistrict(listing.district, district)) return false;
      if (q) {
        const hay = `${listing.title} ${displayMulti(listing.subject)} ${listing.other_subjects} ${displayMulti(listing.level)} ${listing.other_levels} ${listing.description} ${listing.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [listings, type, mode, district, q]);

  filteredLengthRef.current = filtered.length;

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;
  const showSentinel = hasMore || loadingMore;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !showSentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        if (loadingMoreRef.current) return;
        if (visibleCountRef.current >= filteredLengthRef.current) return;

        loadingMoreRef.current = true;
        setLoadingMore(true);

        const prevCount = visibleCountRef.current;
        const startedAt = performance.now();

        clearScheduledLoad(loadTimeoutRef);
        loadTimeoutRef.current = setTimeout(() => {
          const next = Math.min(prevCount + PAGE_SIZE, filteredLengthRef.current);
          setFadeFromIndex(prevCount);
          setVisibleCount(next);
          setLoadingMore(false);
          loadingMoreRef.current = false;
          loadTimeoutRef.current = null;
        }, Math.max(0, LOAD_MORE_MIN_MS - (performance.now() - startedAt)));
      },
      { root: null, rootMargin: "200px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [showSentinel, filtered.length]);

  useEffect(() => () => clearScheduledLoad(loadTimeoutRef), []);

  return (
    <div className="directory">
      <label className="search">
        <IconSearch className="search-icon" />
        <span className="sr-only">{copy.home.searchLabel}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={copy.home.searchPlaceholder}
        />
      </label>

      <div className="toolbar">
        <div className="chips" role="tablist" aria-label={copy.home.typeAll}>
          <Chip pressed={type === "all"} onClick={() => setType("all")}>{copy.home.typeAll}</Chip>
          <Chip pressed={type === "student"} onClick={() => setType("student")}>{copy.home.typeStudent}</Chip>
          <Chip pressed={type === "tutor"} onClick={() => setType("tutor")}>{copy.home.typeTutor}</Chip>
        </div>
        <button
          type="button"
          className={`filter-btn${filterActive ? " is-active" : ""}`}
          aria-expanded={filtersOpen}
          onClick={() => setFiltersOpen((open) => !open)}
        >
          <IconFilter />
          {copy.home.filter}
          {filterActive ? <span className="filter-dot" /> : null}
        </button>
      </div>

      {filtersOpen ? (
        <div className="filter-panel">
          <p className="filter-heading">{copy.home.filterTitle}</p>
          <label>
            {copy.home.filterMode}
            <select value={mode} onChange={(event) => setMode(event.target.value)}>
              <option value="all">{copy.home.filterAll}</option>
              {MODES.map((value) => (
                <option key={value} value={value}>{value}</option>
              ))}
            </select>
          </label>
          <label>
            {copy.home.filterDistrict}
            <select value={district} onChange={(event) => setDistrict(event.target.value)}>
              <option value="all">{copy.home.filterAll}</option>
              {DISTRICT_GROUPS.map((group) => (
                <optgroup key={group.label} label={group.label}>
                  {group.values.map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <div className="filter-actions">
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setMode("all");
                setDistrict("all");
              }}
            >
              {copy.home.filterClear}
            </button>
            <button type="button" className="btn-primary" onClick={() => setFiltersOpen(false)}>
              {copy.home.filterDone}
            </button>
          </div>
        </div>
      ) : null}

      {filtered.length === 0 ? (
        <p className="empty">
          {copy.home.empty}
          <span className="empty-hint">{copy.home.emptyHint}</span>
        </p>
      ) : (
        <>
          <p className="listing-status">{copy.home.resultCount(filtered.length)}</p>
          <ul className="listing-list" aria-busy={loadingMore}>
            {visible.map((listing, index) => (
              <li
                key={listing.id}
                className={index >= fadeFromIndex ? "listing-list-item-enter" : undefined}
              >
                <ListingRow listing={listing} to={`/cases/${listing.slug}`} />
              </li>
            ))}
          </ul>
          {showSentinel ? (
            <div ref={sentinelRef} className="listing-sentinel">
              {loadingMore ? (
                <>
                  <IconSpinner className="listing-spinner" />
                  <span className="sr-only">{copy.home.loadingMore}</span>
                </>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

function Chip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button type="button" className="chip" aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  );
}