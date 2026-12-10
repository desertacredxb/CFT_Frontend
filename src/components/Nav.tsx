import { clientPortalUrl } from "../data/clientPortal";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiMoon, FiSun } from "react-icons/fi";

declare global {
  interface Window {
    googleTranslateElementInit: () => void;
    google: any;
  }
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme")
      ? localStorage.getItem("theme") === "dark"
      : true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Insights", path: "/blogs" },
    { label: "Market AI", path: "/market-ai" },
    { label: "About Us", path: "/about" },
    { label: "Contact Us", path: "/Contact" },
    { label: "Features", path: "/features" },
  ];

  useEffect(() => {
    const googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          autoDisplay: false,
          includedLanguages: "en,hi,gu,mr,ta,te,bn,ml,pa,kn,as,or",
        },
        "google_translate_element",
      );
    };

    const loadGoogleTranslateScript = () => {
      if (!window.googleTranslateElementInit) {
        const script = document.createElement("script");
        script.src =
          "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
        window.googleTranslateElementInit = googleTranslateElementInit;
      }
    };

    loadGoogleTranslateScript();
  }, []);

  return (
    <>
      <nav
        className={`w-full fixed z-40 border-b transition-colors ${
          darkMode
            ? "bg-black text-white border-gray-800"
            : "bg-white text-black border-gray-200"
        }`}
        style={{ top: "0px" }} // Adjust based on widget height
      >
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Mobile View */}
            <div className="flex items-center w-full justify-between lg:hidden">
              <a href="/">
                <img
                  src={"/MT-logo.png"}
                  alt="Master Trader"
                  className="h-[80px] aspect-auto"
                  draggable="false"
                />
              </a>
              <div className="flex gap-4">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-xl"
                >
                  {darkMode ? <FiSun /> : <FiMoon />}
                </button>
                <button aria-label="Open menu" aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)} className="text-2xl">
                  <FiMenu />
                </button>
              </div>
            </div>

            {/* Desktop View */}
            <div className="hidden lg:flex w-full justify-between items-center">
              <div className="flex items-center space-x-4">
                <div
                  className={`h-20 pr-6 mr-6 border-r flex items-center ${
                    darkMode ? "border-gray-400" : "border-gray-600"
                  }`}
                >
                  <a href="/">
                    <img
                      src={"/MT-logo.png"}
                      alt="Master Trader"
                      className="h-16"
                      draggable="false"
                    />
                  </a>
                </div>
                <div className="flex items-center gap-8">
                  {navItems.map((item, index) => (
                    <a
                      key={index}
                      href={item.path}
                      onClick={() => setActiveItem(item.label)}
                      className={`pb-2 text-sm transition-colors hover:text-[var(--primary-color)] ${
                        activeItem === item.label ? "font-light text-md" : ""
                      }`}
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-6 relative">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="text-xl"
                >
                  {darkMode ? <FiSun /> : <FiMoon />}
                </button>
                <div
                  className={`w-px h-6 ${
                    darkMode ? "bg-gray-600" : "bg-gray-400"
                  }`}
                ></div>

                <a href={clientPortalUrl} className="text-sm hover:text-[var(--primary-color)]">
                  Login
                </a>
                <a
                  href={clientPortalUrl}
                  className={`text-sm border py-2 px-4 rounded-full shadow-[0_0_10px_var(--primary-color)] transition ${
                    darkMode
                      ? "border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-white hover:text-black"
                      : "border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-black hover:text-white"
                  }`}
                >
                  Sign up
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div
            className={`lg:hidden fixed inset-0 z-[9999] flex flex-col pl-2 pr-5 pb-6 pt-3 mt-16 ${
              darkMode ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            <div className="flex justify-between items-center mb-6">
              <img src={"MT-logo.png"} alt="Master Trader" className="w-36" />
              <button aria-label="Close menu" onClick={() => setIsOpen(false)} className="text-2xl">
                ✕
              </button>
            </div>

            <div className="flex flex-col space-y-4 px-5">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => {
                    setActiveItem(item.label);
                    setIsOpen(false);
                  }}
                  className="text-lg hover:text-[var(--primary-color)]"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={clientPortalUrl}
                className="w-fit text-left border border-[var(--primary-color)] text-[var(--primary-color)] py-2 px-4 rounded-md"
              >
                Sign up
              </a>

              <a href={clientPortalUrl} className="w-fit text-lg hover:text-[var(--primary-color)]">
                Login
              </a>
            </div>
          </div>
        )}
      </nav>

      {!isOpen && (
        <div
          id="google_translate_element"
          className="fixed z-[99] right-[100px] top-[24px] translate-x-0 md:right-[120px] md:top-[24px] lg:right-[280px] lg:top-[23px] lg:-translate-x-1/2"
        />
      )}
    </>
  );
};

export default Navbar;
