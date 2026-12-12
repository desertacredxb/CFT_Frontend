import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { publicPageMetadata, publicSite } from "./src/data/publicPageMetadata";

function escapeHtml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Remove the retired trackers before Vite builds any public page from the HTML template.
const retiredPixelIds = ["889024904059712", "738311215815734"];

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
