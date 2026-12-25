import { redirect } from "react-router";
import { copy } from "../copy/zh-HK";

export function meta() {
  return [{ title: copy.meta.listingsTitle }];
}

export function loader() {
  return redirect("/");
}

export default function CasesRedirect() {
  return null;
}
