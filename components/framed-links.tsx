"use client";

import { useEffect } from "react";

/**
 * When the site is embedded in another page's iframe, links to other sites
 * open in a new tab: GitHub and most spec hosts refuse to be framed, so
 * following them inside the frame would show a blank box. Links within the
 * site stay in the frame.
 */
export function FramedLinks() {
  useEffect(() => {
    if (window.self === window.top) return;
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement) || link.target) return;
      if (link.origin === window.location.origin) return;
      link.target = "_blank";
      link.rel = `${link.rel} noopener`.trim();
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
