import { useRef, useState } from "react";
import { metaPixelId } from "../data/metaPixel";

type LeadContext = {
  event_id: string;
  source: string;
  consent: true;
  fbp?: string;
  fbc?: string;
};

function cookie(name: string) {
  return document.cookie.split("; ").find(value => value.startsWith(name + "="))?.slice(name.length + 1);
}

function landingClick() {
  const id = new URL(location.href).searchParams.get("fbclid");
  const click = id && /^[A-Za-z0-9_-]{6,500}$/.test(id) ? `fb.1.${Date.now()}.${id}` : undefined;
  try {
    if (click) sessionStorage.setItem("mt_website_click", click);
    return click || sessionStorage.getItem("mt_website_click") || undefined;
  } catch {
    return click;
  }
}

const firstClick = landingClick();

const publicPaths = new Set([
  "/", "/contact", "/about", "/blogs", "/category/dabba-trading/", "/disclaimer",
  "/features", "/knowledge", "/knowledge/commodity-trading", "/knowledge/equity-trading",
  "/knowledge/future-options", "/knowledge/intraday-trading", "/knowledge/margin-trading",
  "/knowledge/trading", "/lead-form", "/market-ai", "/markets", "/markets/comex",
  "/markets/crypto", "/markets/forex", "/markets/mcx", "/markets/nse-f-o",
  "/markets/us-stocks-indices", "/privacy-policy", "/products", "/products/comex",
  "/products/forex", "/products/cfd-instrument", "/products/commodity", "/products/indexes",
  "/products/stocks", "/signup", "/terms-conditions"
]);

function safePixelLocation(raw: string) {
  if (!raw) return true;
  try {
    const url = new URL(raw);
    const safePath = url.origin === location.origin
      ? publicPaths.has(url.pathname.replace(/\/$/, "").toLowerCase() || "/") : url.pathname === "/";
    return safePath && !url.hash && [...url.searchParams].every(([key, value]) =>
      key === "fbclid" && /^[A-Za-z0-9_-]{6,500}$/.test(value)
    );
  } catch {
    return false;
  }
}

export function useMetaLead() {
  const [consent, setConsent] = useState(false);
  const pending = useRef<LeadContext>();
  const sent = useRef<string>();
  const currentAction = useRef<string>();

  function context(action: string) {
    if (!consent || !window.crypto?.randomUUID) return undefined;
    try {
      if (currentAction.current !== action) {
        currentAction.current = action;
        pending.current = undefined;
      }
      return pending.current ??= {
        event_id: crypto.randomUUID(), consent: true,
        source: location.origin + location.pathname,
        fbp: cookie("_fbp"), fbc: cookie("_fbc") || firstClick || landingClick(),
      };
    } catch {
      return undefined;
    }
  }

  function confirm(receipt: unknown) {
    const id = pending.current?.event_id;
    if (!id || !consent || receipt !== id || sent.current === id) return;
    if (!safePixelLocation(location.href) || !safePixelLocation(document.referrer)) return;
    try {
      window.fbq?.("trackSingle", metaPixelId, "Lead", {}, { eventID: id });
      sent.current = id;
    } catch { /* An unavailable analytics SDK must not affect the form. */ }
  }

  function updateConsent(value: boolean) {
    setConsent(value);
    if (!value) pending.current = undefined;
  }

  return { consent, updateConsent, context, confirm };
}

export default function MetaLeadConsent({ checked, onChange }: {
  checked: boolean; onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-2 text-xs leading-relaxed">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span>Allow Master Trader to share this enquiry event and browser identifiers with Meta to measure ads (optional).</span>
    </label>
  );
}
