import { FaAndroid, FaApple } from "react-icons/fa";

const mobileApps = [
  { platform: "Android", icon: FaAndroid, href: "https://v2.mastertrader.co.in/client/" },
  { platform: "iPhone", icon: FaApple, href: "https://v2.mastertrader.co.in/ios/" },
];

export default function MobileAppLinks() {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Install Master Trader">
      {mobileApps.map(({ platform, icon: Icon, href }) => (
        <a
          key={platform}
          href={href}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-xl border border-gray-600 bg-gray-950 px-4 py-2 text-white transition-colors hover:border-[var(--primary-color)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-color)]"
        >
          <Icon aria-hidden="true" className="h-5 w-5" />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[11px] text-gray-300">Install on</span>
            <span className="text-sm font-semibold">{platform}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
