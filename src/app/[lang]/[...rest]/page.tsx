import { notFound } from "next/navigation";

// Any unknown URL under /en or /es renders the localized 404 page.
export default function CatchAll() {
  notFound();
}
