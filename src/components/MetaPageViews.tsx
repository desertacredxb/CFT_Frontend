import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { metaPixelId } from "../data/metaPixel";

declare global {
  interface Window {
    fbq?: (method: "trackSingle", pixelId: string, event: "PageView" | "Lead", data?: Record<string, never>, options?: { eventID: string }) => void;
  }
}

export default function MetaPageViews() {
  const { pathname, search } = useLocation();
  const page = pathname + search;
  // The HTML bootstrap sends the first view, including on full page reloads.
  const previousPage = useRef(page);

  useEffect(() => {
    if (previousPage.current === page) return;
    previousPage.current = page;
    window.fbq?.("trackSingle", metaPixelId, "PageView");
  }, [page]);

  return null;
}
