import { cacheLife } from "next/cache";
import { resolveSchedule } from "@/lib/schedule";

/**
 * Server-side schedule resolution. Cached for hours so the static page
 * re-checks the date regularly and flips to "to be announced" once a
 * configured session has started.
 */
export async function getSchedule() {
  "use cache";
  cacheLife("hours");
  return resolveSchedule(new Date());
}
