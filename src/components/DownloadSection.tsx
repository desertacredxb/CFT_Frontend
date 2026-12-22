import AppInstallLinks from "./AppInstallLinks";
import { clientPortalUrl } from "../data/clientPortal";
// import gif from "../assets/trading-gif.gif"; // ✅ new gif
import gif from "../assets/trading-img.webp";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function DownloadSection() {

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <div className="bg-white dark:bg-[var(--bg-color1)] text-black dark:text-white transition-colors duration-300">
      <div
        className="w-11/12 md:w-5/6 mx-auto py-12 flex flex-col-reverse md:flex-row items-center justify-between gap-10"
        data-aos="fade-up"
      >
        {/* Left: GIF */}
        <div className="md:w-1/2 flex justify-center ">
          <img
            src={gif}
            alt="Master Trader on desktop and mobile"
            width={1111}
            height={1111}
            loading="lazy"
            className="max-w-[90%] md:max-w-full "
            draggable="false"
          />
        </div>

        {/* Right: Text & Buttons */}
        <div className="md:w-1/2 text-left">
          <h2 className="text-3xl md:text-4xl font-semibold leading-tight mb-4">
            Download{" "}
            <span className="text-[var(--primary-color)] italic font-bold">
              Master Trader
            </span>
          </h2>

          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
            Access global markets like Forex, Indices, Commodities, and Shares, all from one powerful online trading platform built for serious growth. Enjoy ₹0 commission, up to 500x leverage, and instant, reliable payouts that put you in full control, every single time you trade. No hidden fees, no unnecessary delays, and no fine print standing between you and your profits.
          </p>
          <i className="font-semibold block text-gray-800 dark:text-gray-200">
            Master Trader - Designed for Traders Who Mean Business.
          </i>

          {/* Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <a
              href={clientPortalUrl}
              className="bg-[var(--primary-color)] text-black px-8 py-3 rounded-full font-semibold hover:shadow-[0_0_25px_var(--primary-color)] transition duration-300"
            >
              Start Trading Now
            </a>

            <AppInstallLinks />
          </div>
          <div className="mt-4 space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <p><strong>Android:</strong> Open in Chrome, tap Android App on the V2 screen, then tap Install.</p>
            <p><strong>iPhone:</strong> Open in Safari, download the Master Trader profile, then open Settings to review and install it.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
