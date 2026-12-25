import { Link } from "react-router";
import { copy } from "../copy/zh-HK";
import { BrandLockup } from "./BrandLockup";
import { IconClose, IconPlus } from "./icons";

export function SiteChrome({
  children,
  withFab = false,
  withClose = false,
  compactBrand = false,
  wide = false,
}: {
  children: React.ReactNode;
  withFab?: boolean;
  withClose?: boolean;
  compactBrand?: boolean;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "shell shell-wide" : "shell"}>
      <header className="topbar">
        <BrandLockup compact={compactBrand} />
        {withClose ? (
          <Link className="icon-btn" to="/" aria-label={copy.form.close}>
            <IconClose />
          </Link>
        ) : null}
      </header>
      {children}
      <footer className="site-footer">
        <nav className="footer-inline" aria-label={copy.footer.socialHeading}>
          <a href={copy.footer.instagram} rel="noopener noreferrer" target="_blank">Instagram</a>
          <span className="footer-dot" aria-hidden="true">·</span>
          <a href={copy.footer.threads} rel="noopener noreferrer" target="_blank">Threads</a>
          <span className="footer-dot" aria-hidden="true">·</span>
          <a href={copy.footer.whatsapp} rel="noopener noreferrer" target="_blank">WhatsApp</a>
          <span className="footer-dot" aria-hidden="true">·</span>
          <a href={`mailto:${copy.footer.email}`}>{copy.footer.email}</a>
        </nav>
      </footer>
      {withFab ? (
        <Link className="fab" to="/submit" aria-label={copy.home.fab}>
          <IconPlus />
          <span className="fab-label">{copy.home.fab}</span>
        </Link>
      ) : null}
    </div>
  );
}