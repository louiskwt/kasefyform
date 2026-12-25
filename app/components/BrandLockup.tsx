import { Link } from "react-router";
import { copy } from "../copy/zh-HK";

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <Link className={`lockup${compact ? " lockup-compact" : ""}`} to="/" aria-label={copy.chrome.home}>
      <img className="lockup-mark" src="/mark-192.png" alt="" width={compact ? 40 : 64} height={compact ? 40 : 64} />
      <span className="lockup-text">
        <span className="lockup-name">{copy.brand}</span>
        {compact ? null : (
          <span className="lockup-tagline">
            {copy.taglineBefore}
            <span className="accent-case">{copy.taglineAccent}</span>
          </span>
        )}
      </span>
    </Link>
  );
}
