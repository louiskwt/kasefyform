import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import type { Route } from "./+types/root";
import { copy } from "./copy/zh-HK";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.png", type: "image/png" },
  { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
  { rel: "icon", href: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-HK">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#F8FAFC" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message: string = copy.error.title;
  let details: string = copy.error.details;
  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? copy.error.notFound : copy.error.genericStatus(error.status);
    details = error.status === 404 ? copy.error.notFoundDetails : error.statusText || details;
  }
  return (
    <main className="shell">
      <h1>{message}</h1>
      <p className="lede">{details}</p>
      <p><a className="btn-primary" href="/">{copy.error.back}</a></p>
    </main>
  );
}
