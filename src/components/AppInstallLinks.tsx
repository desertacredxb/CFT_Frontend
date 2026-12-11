import { useId, useRef } from "react";
import { FaAndroid, FaApple, FaDesktop } from "react-icons/fa";
import "./AppInstallLinks.css";

const webAppUrl = "https://v2.mastertrader.co.in/client/";
const mobileApps = [
  { platform: "Android", icon: FaAndroid, href: webAppUrl },
  { platform: "iPhone", icon: FaApple, href: "https://v2.mastertrader.co.in/ios/" },
];

export default function AppInstallLinks({ dock = false }: { dock?: boolean }) {
  const desktopDialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  return (
    <>
      <div className={dock ? "app-installs app-installs-dock" : "app-installs"} role="group" aria-label="Install Master Trader">
        {mobileApps.map(({ platform, icon: Icon, href }) => (
          <a key={platform} href={href} aria-label={`Install on ${platform}`}>
            <Icon aria-hidden="true" />{platform}
          </a>
        ))}
        <button type="button" aria-label="Install on Desktop" aria-haspopup="dialog" onClick={() => desktopDialog.current?.showModal()}>
          <FaDesktop aria-hidden="true" />Desktop
        </button>
      </div>
      <dialog ref={desktopDialog} aria-labelledby={titleId} className="app-install-dialog">
        <h2 id={titleId} className="text-xl font-semibold">Install Master Trader on desktop</h2>
        <p className="my-4">Open Master Trader in Chrome or Edge on your computer. Select the install icon in the address bar, then choose Install.</p>
        <p className="mb-5 text-sm">In Chrome, you can also open the browser menu and choose Cast, save, and share → Install page as app.</p>
        <div className="flex flex-wrap items-center gap-4">
          <a className="rounded-lg bg-[var(--primary-color)] px-4 py-3 font-semibold text-black" href={webAppUrl}>Open Master Trader</a>
          <button type="button" className="rounded-lg px-4 py-3 underline" onClick={() => desktopDialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
