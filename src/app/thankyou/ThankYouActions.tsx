"use client";

import { useEffect, useState } from "react";

/** Front-end only: no community link is fetched. Returns visitors to the page they registered from. */
export function ThankYouActions() {
  const [backHref, setBackHref] = useState("/ggl");

  useEffect(() => {
    try {
      const from = sessionStorage.getItem("fithappns:thankyou-from");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after hydration
      if (from && from.startsWith("/")) setBackHref(from);
    } catch {
      /* ignore */
    }
  }, []);

  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
      <p className="max-w-xl rounded-[var(--radius-md)] bg-white/5 p-4 text-sm text-ink-inverse-muted ring-1 ring-white/10">
        Preview only: this page shows the confirmation design. No registration was sent or stored.
      </p>
      <a href={backHref} className="inline-flex min-h-12 items-center px-1 font-semibold underline underline-offset-4">
        Back to the workshop page
      </a>
    </div>
  );
}
