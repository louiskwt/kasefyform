import { Directory } from "../components/Directory";
import { SiteChrome } from "../components/SiteChrome";
import { cloudflareContext } from "../context";
import { copy } from "../copy/zh-HK";
import { getApprovedListings } from "../services/cases.server";
import type { Route } from "./+types/home";

export function meta() {
  return [
    { title: copy.meta.homeTitle },
    { name: "description", content: copy.meta.homeDescription },
  ];
}

export async function loader({ context }: Route.LoaderArgs) {
  const listings = await getApprovedListings(context.get(cloudflareContext).env);
  return { listings };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <SiteChrome withFab>
      <Directory listings={loaderData.listings} />
    </SiteChrome>
  );
}
