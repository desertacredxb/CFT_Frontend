import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { publicPageMetadata, publicSite } from "./src/data/publicPageMetadata";
import { metaPixelId } from "./src/data/metaPixel";

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Remove the retired trackers before Vite builds any public page from the HTML template.
const retiredPixelIds = ["889024904059712", "738311215815734"];

const metaPixelScript = `
  (function () {
    if (!window.fbq) {
      const fbq = function () {
        if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments);
        else fbq.queue.push(arguments);
      };
      fbq.queue = [];
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      window.fbq = fbq;
      window._fbq = window._fbq || fbq;

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }
    // React Router tracks subsequent page changes.
    window.fbq.disablePushState = true;
    window.fbq("init", "${metaPixelId}");
    window.fbq("trackSingle", "${metaPixelId}", "PageView");
  })();
`;

function removeRetiredPixels(html: string) {
  return html.replace(/<(script|noscript)\b[^>]*>[\s\S]*?<\/\1>/gi, (element) => {
    const isMetaTracker = element.includes("connect.facebook.net/en_US/fbevents.js")
      || element.includes("www.facebook.com/tr?id=");
    const isRetired = retiredPixelIds.some((id) => element.includes(id));
    return isMetaTracker && isRetired ? "" : element;
  });
}

export default defineConfig({
  plugins: [
    react(),
    {
      name: "production-tag-manager",
      transformIndexHtml: {
        order: "post",
        handler(html) {
          const production = (process.env.VERCEL_TARGET_ENV ?? process.env.VERCEL_ENV) === "production";
          const snippets = /<!-- Google Tag Manager( \(noscript\))? -->\s*<(?:script|noscript)>[\s\S]*?<!-- End Google Tag Manager(?: \(noscript\))?\s*-->/g;
          for (const [block, noscript] of html.matchAll(snippets)) {
            if (!block.includes("GTM-MX59FDW6")) continue;
            html = html.replace(block, "");
            if (production) {
              // Keep the new container first even when other plugins prepend tags.
              const openingTag = noscript ? "<body>" : "<head>";
              html = html.replace(openingTag, () => openingTag + "\n  " + block);
            }
          }
          return html;
        },
      },
    },
    {
      name: "public-page-html",
      enforce: "post",
      transformIndexHtml: {
        order: "pre",
        handler(html) {
          return {
            html: removeRetiredPixels(html),
            tags: [{
              tag: "meta",
              attrs: {
                name: "facebook-domain-verification",
                content: "ehe4rd55z82evf1n04xlperjd8ssx0",
              },
              injectTo: "head",
            }, {
              tag: "script",
              children: metaPixelScript,
              injectTo: "head",
            }, {
              tag: "noscript",
              children: [{
                tag: "img",
                attrs: {
                  src: `https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`,
                  width: "1", height: "1", style: "display:none", alt: "",
                },
              }],
              injectTo: "body-prepend",
            }],
          };
        },
      },
      generateBundle(_, bundle) {
        const shell = bundle["index.html"];
        if (!shell || shell.type !== "asset" || typeof shell.source !== "string") {
          this.error("Missing built index.html");
        }
        for (const [page, { title, description }] of Object.entries(publicPageMetadata)) {
          if (page === "market-ai") continue;
          const tags = [
            `<title>${escapeHtml(title)}</title>`,
            `<meta data-rh="true" name="description" content="${escapeHtml(description)}" />`,
            `<link data-rh="true" rel="canonical" href="${publicSite}/${page}" />`,
          ].join("\n  ");
          this.emitFile({
            type: "asset",
            fileName: `page-html/${page}.html`,
            source: shell.source.replace(/<title>[^<]*<\/title>/, tags),
          });
        }
      },
    },
  ],
});
