"use client";

import { app_theme } from "@/lib/atoms";
import { IMAGES, PAGES, NAV_BAR } from "@/lib/constants";
import { useAtomValue } from "jotai";
import Image from "next/image";
import ThemeToggle from "./general/theme-toggle";
import Sidebar from "./general/sidebar";
import { cn } from "@/lib/utils";
import { miller } from "@/lib/fonts";
import Link from "next/link";
import IdeaSubmission from "./general/idea-submission";
import SubscribeModal from "./general/subscribe-modal";
import { useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import { usePathname } from "next/navigation";
import { getWeather } from "@/lib/requests";

/** Nav items that fit across a phone; the menu carries every section. */
const MOBILE_NAV_ITEMS = 5;

const Header = () => {
  const theme = useAtomValue(app_theme);
  // Set while the page opens on a full-screen image (feature-article.tsx).
  const [opener, setOpener] = useState(false);
  const [pastOpener, setPastOpener] = useState(false);

  const pathname = usePathname();
  const isActive = (href: string) =>
    href === PAGES.home ? pathname === href : pathname.startsWith(href);

  const [weather, setWeather] = useState({ temp: 0, condition: "" });
  const [isLargeHeaderVisible, setIsLargeHeaderVisible] = useState(true);
  const [isLargeScreen, setIsLargeScreen] = useState(true);
  const largeHeaderRef = useRef<HTMLDivElement | null>(null);

  const logo =
    theme === "dark" ? IMAGES.logos.osgard_white : IMAGES.logos.osgard_gold;

  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  useEffect(() => {
    const fetchWeather = async () => {
      const weather = await getWeather();

      setWeather(weather);
    };

    fetchWeather();
  }, []);

  useEffect(() => {
    if (!largeHeaderRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsLargeHeaderVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px",
      },
    );

    observer.observe(largeHeaderRef.current);

    return () => {
      if (largeHeaderRef.current) observer.unobserve(largeHeaderRef.current);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1024);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // A full-screen opening image keeps the header away until the reader
  // scrolls past it. CSS does the hiding from first paint; this only marks
  // <html> once the image is passed, so the header slides in.
  useEffect(() => {
    const root = document.documentElement;
    const image = document.querySelector<HTMLElement>("[data-fullscreen-opener]");
    setOpener(!!image);
    if (!image) {
      root.removeAttribute("data-past-opener");
      return;
    }

    const onScroll = () => {
      const past = image.getBoundingClientRect().bottom <= 80;
      setPastOpener(past);
      root.toggleAttribute("data-past-opener", past);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      root.removeAttribute("data-past-opener");
    };
  }, [pathname]);

  // Show small header when large header is off screen OR on small screens
  const showSmallHeader = opener
    ? pastOpener
    : !isLargeHeaderVisible || !isLargeScreen;

  return (
    <>
      {/* Small Header - slides down from top when needed */}
      <header
        data-chrome="small"
        className={cn(
          "fixed top-0 z-50 w-full dark:bg-black bg-white border flex flex-col transition-transform duration-300",
          showSmallHeader ? "translate-y-0" : "-translate-y-full",
        )}
      >
        {/* Top row: Sidebar, Logo, Theme Toggle */}
        <div className="flex items-center justify-between p-4 gap-4 max-w-7xl mx-auto w-full border-t">
          <Sidebar />

          <div className="flex items-center justify-center flex-col gap-1 transition-all">
            <Link href={PAGES.home}>
              <Image
                src={logo.src}
                alt="The Babcock Torch"
                width={logo.width}
                height={logo.height}
                className="w-40 sm:w-48 h-auto"
              />
            </Link>

            <p
              className={cn(
                "text-xs text-muted-foreground hidden sm:block",
                miller.className,
              )}
            >
              The University Daily, Est. 2025
            </p>
          </div>

          <div className="flex items-center justify-center gap-4">
            <ThemeToggle />
          </div>
        </div>

        {/* Navigation Menu: the first five on phones, the rest in the menu. */}
        <nav className="w-full border-t flex whitespace-nowrap">
          <div className="flex items-center justify-center px-1 py-0.5 flex-1">
            {NAV_BAR.map((category, i) => (
              <Link
                href={category.href}
                key={i}
                className={cn(i >= MOBILE_NAV_ITEMS && "hidden md:block")}
              >
                <div
                  className={cn(
                    "px-2 sm:px-5 py-2.5 text-xs sm:text-sm font-medium border-b-2 border-transparent hover:border-primary transition-colors cursor-pointer",
                    isActive(category.href)
                      ? "border-primary font-semibold"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {category.name}
                </div>
              </Link>
            ))}
          </div>
        </nav>
      </header>

      {/* Large Header - main header section */}
      <div
        ref={largeHeaderRef}
        data-chrome="bar"
        className="w-full dark:bg-black bg-white border-b hidden lg:block"
      >
        {/* Top section with date, logo, and buttons */}
        <div className="w-full max-w-7xl mx-auto px-6 pt-6 pb-4">
          <div className="flex items-center justify-center relative">
            {/* Left: Date and Weather */}
            <div className="flex flex-col gap-1.5 absolute left-0">
              <p className="whitespace-nowrap text-sm font-medium">{date}</p>

              {weather.temp !== 0 && (
                <p className="whitespace-nowrap text-sm font-medium">
                  {Math.floor(weather.temp)} °C | {weather.condition}
                </p>
              )}

              <Sidebar />
            </div>

            {/* Center: Large Logo */}
            <div className="flex items-center justify-center flex-col gap-1">
              <Link href={PAGES.home}>
                <Image
                  src={logo.src}
                  alt="The Babcock Torch"
                  width={logo.width}
                  height={logo.height}
                  className="w-96 h-auto"
                />
              </Link>
              <p className={cn("text-sm", miller.className)}>
                The University Daily, Est. 2025
              </p>
            </div>

            {/* Right: Talk to the Torch and Theme Toggle */}
            <div className="flex flex-col items-end gap-3 absolute right-0">
              <IdeaSubmission />
              <ThemeToggle />
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="w-full">
          <div className="w-full border-b max-w-7xl mx-auto px-6 flex items-center justify-center">
            {NAV_BAR.map((category, i) => (
              <Link href={category.href} key={i}>
                <div
                  className={cn(
                    "px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:border-primary transition-colors cursor-pointer",
                    isActive(category.href)
                      ? "border-primary font-semibold"
                      : "",
                  )}
                >
                  {category.name}
                </div>
              </Link>
            ))}
          </div>
        </nav>

        {pathname === PAGES.home && (
          <div className="w-full border-t">
            <div className="w-full max-w-5xl mx-auto px-6 py-4 flex items-center justify-evenly gap-8">
              <SubscribeModal
                trigger={
                  <button className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                    <Mail className="w-6 h-auto text-gold dark:text-white" />
                    <span className="font-medium text-sm">
                      Subscribe to The Torch
                    </span>
                  </button>
                }
              />

              <IdeaSubmission
                trigger={
                  <button className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
                    <svg
                      className="w-6 h-auto text-gold dark:text-white"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 2L12 22M2 12L22 12"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="font-medium text-sm">Submit a Story</span>
                  </button>
                }
              />

              <Link
                href={PAGES.communities}
                className="flex items-center gap-3 hover:opacity-80 transition-opacity"
              >
                <svg
                  className="w-6 h-auto text-gold dark:text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="9"
                    cy="7"
                    r="4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-medium text-sm">
                  View Communities at Babcock
                </span>
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Spacer to push content down below the fixed small header on mobile/tablet */}
      <div data-chrome="bar" className="h-22.5 sm:h-30 lg:hidden" />
    </>
  );
};

export default Header;
