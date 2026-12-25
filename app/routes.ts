import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),
  route("cases", "./routes/cases.tsx"),
  route("cases/:slug", "./routes/case.tsx"),
  route("submit", "./routes/submit.tsx"),
  route("sitemap.xml", "./routes/sitemap.ts"),
] satisfies RouteConfig;
