import { useRef } from "react";
import { metaPixelId } from "../data/metaPixel";

type LeadContext = {
  event_id: string;
  source: string;
  fbp?: string;
  fbc?: string;
};

function cookie(name: string) {
  try {
    return document.cookie.split(/;\s*/).find(value => value.startsWith(name + "="))?.slice(name.length + 1);
  } catch {
    return undefined;
  }
}

function landingClick() {
  const id = new URL(location.href).searchParams.get("fbclid");
  const valid = id && /^[A-Za-z0-9_-]{6,500}$/.test(id);
  const existing = cookie("_fbc");
  const click = valid
    ? (existing?.endsWith("." + id) ? existing : `fb.1.${Date.now()}.${id}`)
    : undefined;
  try {
    if (click) sessionStorage.setItem("mt_website_click", click);
    return click || existing || sessionStorage.getItem("mt_website_click") || undefined;
  } catch {
    return click || existing;
  }
}

const firstClick = landingClick();

function newEventId() {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
  return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
}

export function useMetaLead() {
  const pending = useRef<{ action: string; event: LeadContext }>();

  function context(action: string) {
    if (pending.current?.action !== action) {
      const event = {
        event_id: newEventId(),
        source: location.origin + location.pathname,
        fbp: cookie("_fbp"),
        fbc: new URL(location.href).searchParams.has("fbclid") ? landingClick() : firstClick || landingClick(),
      };
      pending.current = { action, event };
    }
    return pending.current.event;
  }

  function confirm(event: LeadContext) {
    if (pending.current?.event !== event) return;
    pending.current = undefined;
    // The SDK reads its document URL when sending, including after async loads.
    // Give this Lead its own clean document without changing the visitor's URL.
    const frame = document.createElement("iframe");
    frame.hidden = true;
    frame.title = "Advertising measurement";
    frame.referrerPolicy = "no-referrer";
    frame.dataset.source = event.source;
    frame.dataset.eventId = event.event_id;
    frame.dataset.pixelId = metaPixelId;
    frame.src = new URL("../assets/lead-pixel.html?no-inline", import.meta.url).href;
    document.body.appendChild(frame);
    window.setTimeout(() => frame.remove(), 60000);
  }

  return { context, confirm };
}

export default function MetaLeadNotice() {
  return (
    <p className="mt-2 text-xs leading-relaxed">
      By submitting, you agree to our <a className="underline" href="/privacy-policy">Privacy Policy</a>, including the use of cookies and similar technologies to measure our advertising.
    </p>
  );
}
