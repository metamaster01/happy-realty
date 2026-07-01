"use client";

import { useEffect, useState } from "react";

/**
 * Tracks a media query and returns whether it currently matches.
 * Used to swap pinned-scroll desktop animations for touch-friendly
 * mobile variants (e.g. draggable card stacks).
 */
export default function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}