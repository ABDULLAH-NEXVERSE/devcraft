"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Smartphone,
  Cpu,
  ShoppingBag,
  Layout,
  Sparkles,
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
  Layers,
  Truck,
  CreditCard,
  Activity,
  Code2,
} from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { industriesData } from "@/data/industriesData";
import { Logo } from "@/components/brand/Logo";

interface ServiceMenuItem {
  slug: string;
  title: string;
  shortDesc: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  heroImage: string;
  metric: string;
}

const serviceIcons: Record<string, React.ReactNode> = {
  "web-development": <Globe className="w-5 h-5 text-accent-ink" />,
  "mobile-app-development": <Smartphone className="w-5 h-5 text-accent-ink" />,
  "custom-software-development": <Cpu className="w-5 h-5 text-accent-ink" />,
  "ecommerce-development": <ShoppingBag className="w-5 h-5 text-accent-ink" />,
  "ui-ux-design": <Layout className="w-5 h-5 text-accent-ink" />,
  "ai-ml-solutions": <Sparkles className="w-5 h-5 text-accent-ink" />,
  "maintenance-support": <ShieldCheck className="w-5 h-5 text-accent-ink" />,
};

const industryIcons: Record<string, React.ReactNode> = {
  "logistics-delivery": <Truck className="w-4 h-4 text-accent-ink" />,
  "procurement-compliance": <ShieldCheck className="w-4 h-4 text-accent-ink" />,
  "ecommerce-retail": <ShoppingBag className="w-4 h-4 text-accent-ink" />,
  "fintech": <CreditCard className="w-4 h-4 text-accent-ink" />,
  "healthcare": <Activity className="w-4 h-4 text-accent-ink" />,
};

export const Megamenu: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  // Switch to dark glass while a deep/forest band is under the bar.
  const [onDark, setOnDark] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      // Look *through* the floating bar at whatever section sits behind it.
      const under = document.elementsFromPoint(window.innerWidth / 2, 44).find((n) => !n.closest("header"));
      setOnDark(!!under?.closest(".t-ink, .t-night, .t-forest, .t-char, .t-jet, .t-em, .ds-deep, .ds-forest"));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Derive dynamic services list from data
  const servicesList: ServiceMenuItem[] = servicesData.map((s) => ({
    slug: s.slug,
    title: s.title,
    shortDesc: s.shortDesc,
    href: `/services/${s.slug}`,
    icon: serviceIcons[s.slug] || <Code2 className="w-5 h-5 text-accent-ink" />,
    badge: s.badge,
    heroImage: s.heroImage,
    metric: s.metrics[0] ? `${s.metrics[0].value} ${s.metrics[0].label}` : "Production Ready",
  }));

  const [hoveredService, setHoveredService] = useState<ServiceMenuItem>(servicesList[0]);
  const [hoveredIndustry, setHoveredIndustry] = useState(industriesData[0]);

  return (
    <header data-dark={onDark && !mobileOpen} className="group/nav fixed top-3 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      <nav className="w-full max-w-[1400px] rounded-[4px] pl-4 pr-2 sm:pl-6 py-2 flex items-center justify-between shadow-[0_14px_40px_-22px_rgb(5_10_9/0.45)] transition-colors duration-300 border border-rule bg-paper/80 backdrop-blur-xl backdrop-saturate-150 pointer-events-auto group-data-[dark=true]/nav:bg-jet/70 group-data-[dark=true]/nav:border-rule-light">
        {/* Brand Logo with subtle hover halo */}
        <Link href="/" className="flex items-center group transition-transform duration-300 hover:scale-[1.02]">
          <div className="relative h-8 w-[118px] sm:h-9 sm:w-[150px]">
            {/* the real logo: grey letters on light, off-white letters on dark bands */}
            <Logo tone="light" className="absolute inset-0 h-full w-full transition-opacity duration-300 group-data-[dark=true]/nav:opacity-0" />
            <Logo tone="dark" title="" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-300 group-data-[dark=true]/nav:opacity-100" />
          </div>
        </Link>


        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-soft transition-colors group-data-[dark=true]/nav:text-on-deep-soft">
          {/* Services Megamenu */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("services")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/services"
              className="flex items-center hover:text-ink transition-colors py-2 rounded-full group-data-[dark=true]/nav:hover:text-em"
            >
              <span className="hover:text-ink transition-colors">Services</span>
            </Link>

            <AnimatePresence>
              {activeDropdown === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[820px] max-w-[95vw] p-5 rounded-md shadow-[0_30px_70px_-25px_rgb(5_10_9/0.4)] border border-line bg-paper/95 backdrop-blur-xl"
                >
                  <div className="grid grid-cols-12 gap-6 items-stretch">
                    {/* Left Column: Services list — clean, large, focused service names */}
                    <div className="col-span-6 flex flex-col justify-center gap-1.5 py-1">
                      {servicesList.map((item) => {
                        const isHovered = hoveredService.slug === item.slug;
                        return (
                          <Link
                            key={item.slug}
                            href={item.href}
                            onMouseEnter={() => setHoveredService(item)}
                            className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-[3px] transition-all duration-200 group ${
                              isHovered
                                ? "bg-em-wash text-ink"
                                : "text-ink-soft hover:bg-em-wash hover:text-ink"
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg transition-colors shrink-0 ${
                                isHovered
                                  ? "bg-accent/15 text-accent-ink"
                                  : "bg-ink/5 text-ink-faint group-hover:text-ink"
                              }`}
                            >
                              {item.icon}
                            </div>
                            <span className="text-sm sm:text-[15px] font-semibold flex-1 leading-snug">
                              {item.title}
                            </span>
                            {isHovered && (
                              <ArrowRight className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Right Column: Large focused preview image & explore action */}
                    <div className="col-span-6 rounded-2xl overflow-hidden border border-line bg-paper p-4 flex flex-col justify-between">
                      {/* Large Main Focus Preview Image */}
                      <div className="relative w-full h-56 sm:h-64 rounded-[3px] overflow-hidden bg-forest shadow-lg">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredService.slug}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.22 }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={hoveredService.heroImage}
                              alt={hoveredService.title}
                              fill
                              sizes="420px"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-paper/60 via-transparent to-transparent" />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="pt-3 pb-1 space-y-1.5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredService.slug + "-text"}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                          >
                            <h3 className="text-base sm:text-lg font-bold text-ink leading-tight">
                              {hoveredService.title}
                            </h3>
                            <p className="text-xs text-ink-soft line-clamp-2 mt-1 leading-relaxed">
                              {hoveredService.shortDesc}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <Link
                        href={hoveredService.href}
                        className="w-full py-3 rounded-[2px] bg-jet text-paper hover:bg-em hover:text-jet transition-colors text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                      >
                        <span>Explore Service</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setActiveDropdown("industries")}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <Link
              href="/industries"
              className="flex items-center hover:text-ink transition-colors py-2 focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em"
            >
              <span>Industries</span>
            </Link>

            <AnimatePresence>
              {activeDropdown === "industries" && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[820px] max-w-[95vw] p-5 rounded-md shadow-[0_30px_70px_-25px_rgb(5_10_9/0.4)] border border-line bg-paper/95 backdrop-blur-xl"
                >
                  <div className="grid grid-cols-12 gap-6 items-stretch">
                    {/* Left Column: Industries list — clean, large, focused industry names */}
                    <div className="col-span-6 flex flex-col justify-center gap-1.5 py-1">
                      {industriesData.map((ind) => {
                        const isHovered = hoveredIndustry.slug === ind.slug;
                        return (
                          <Link
                            key={ind.slug}
                            href={`/industries/${ind.slug}`}
                            onMouseEnter={() => setHoveredIndustry(ind)}
                            className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-[3px] transition-all duration-200 group ${
                              isHovered
                                ? "bg-em-wash text-ink"
                                : "text-ink-soft hover:bg-em-wash hover:text-ink"
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg transition-colors shrink-0 ${
                                isHovered
                                  ? "bg-accent/15 text-accent-ink"
                                  : "bg-ink/5 text-ink-faint group-hover:text-ink"
                              }`}
                            >
                              {industryIcons[ind.slug] || <Layers className="w-4 h-4 text-accent-ink" />}
                            </div>
                            <span className="text-sm sm:text-[15px] font-semibold flex-1 leading-snug">
                              {ind.title}
                            </span>
                            {isHovered && (
                              <ArrowRight className="w-3.5 h-3.5 text-accent-ink shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>

                    {/* Right Column: Large focused preview image & explore action */}
                    <div className="col-span-6 rounded-2xl overflow-hidden border border-line bg-paper p-4 flex flex-col justify-between">
                      {/* Large Main Focus Preview Image */}
                      <div className="relative w-full h-56 sm:h-64 rounded-[3px] overflow-hidden bg-forest shadow-lg">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredIndustry.slug}
                            initial={{ opacity: 0, scale: 1.04 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            transition={{ duration: 0.22 }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={hoveredIndustry.heroImage}
                              alt={hoveredIndustry.title}
                              fill
                              sizes="420px"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-paper/60 via-transparent to-transparent" />
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <div className="pt-3 pb-1 space-y-1.5">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={hoveredIndustry.slug + "-text"}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                          >
                            <h3 className="text-base sm:text-lg font-bold text-ink leading-tight">
                              {hoveredIndustry.title}
                            </h3>
                            <p className="text-xs text-ink-soft line-clamp-2 mt-1 leading-relaxed">
                              {hoveredIndustry.shortDesc}
                            </p>
                          </motion.div>
                        </AnimatePresence>
                      </div>

                      <Link
                        href={`/industries/${hoveredIndustry.slug}`}
                        className="w-full py-3 rounded-[2px] bg-jet text-paper hover:bg-em hover:text-jet transition-colors text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                      >
                        <span>Explore Industry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Products link */}
          <Link
            href="/products"
            className="hover:text-ink transition-colors flex items-center gap-1.5 focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em"
          >
            <span>Products</span>
            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-accent/15 text-accent-ink border border-accent/25">
              Live
            </span>
          </Link>

          {/* Work / Portfolio */}
          <Link href="/work" className="hover:text-ink transition-colors focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em">
            Work
          </Link>

          {/* Technologies */}
          <Link href="/technologies" className="hover:text-ink transition-colors focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em">
            Technologies
          </Link>

          {/* About Us */}
          <Link href="/about" className="hover:text-ink transition-colors focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em">
            About Us
          </Link>

          {/* Contact */}
          <Link href="/contact" className="hover:text-ink transition-colors focus-ring-emerald rounded-full group-data-[dark=true]/nav:hover:text-em">
            Contact
          </Link>
        </div>

        {/* Persistent "Get a Quote" CTA Button in Accent Emerald */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact?type=quote"
            className="px-5 py-3 rounded-[2px] text-xs font-bold uppercase tracking-[0.08em] bg-jet text-paper hover:bg-em hover:text-jet transition-colors group-data-[dark=true]/nav:bg-em group-data-[dark=true]/nav:text-jet group-data-[dark=true]/nav:hover:bg-paper flex items-center gap-1.5 cursor-pointer group"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2.5 rounded-[2px] bg-char/5 text-jet hover:bg-char/10 transition-colors group-data-[dark=true]/nav:bg-paper/10 group-data-[dark=true]/nav:text-paper"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="lg:hidden absolute top-20 left-4 right-4 rounded-md p-6 shadow-[0_30px_70px_-25px_rgb(5_10_9/0.45)] border border-line bg-paper/95 backdrop-blur-xl max-h-[80vh] overflow-y-auto no-scrollbar"
          >
            <div className="flex flex-col gap-4">
              <div className="text-[11px] font-mono uppercase text-accent-ink tracking-wider">
                Services
              </div>
              <div className="grid grid-cols-1 gap-2">
                {servicesList.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 text-xs font-medium text-ink hover:text-accent-ink p-1.5 rounded-[3px] hover:bg-em-wash"
                  >
                    <div className="p-1 rounded-md bg-em-wash">{item.icon}</div>
                    <span>{item.title}</span>
                  </Link>
                ))}
              </div>

              <div className="h-px bg-line my-1" />

              <div className="text-[11px] font-mono uppercase text-accent-ink tracking-wider">
                Industries
              </div>
              <div className="grid grid-cols-1 gap-2">
                {industriesData.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 text-xs font-medium text-ink hover:text-accent-ink p-1.5 rounded-[3px] hover:bg-em-wash"
                  >
                    <div className="p-1 rounded-md bg-em-wash">{industryIcons[ind.slug]}</div>
                    <span>{ind.title}</span>
                  </Link>
                ))}
              </div>

              <div className="h-px bg-line my-1" />

              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between text-sm font-medium text-ink hover:text-accent-ink"
              >
                <span>Our Products (ProRota, NexEats, NexRider)</span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-accent/15 text-accent-ink">
                  Live
                </span>
              </Link>

              <Link
                href="/work"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-ink hover:text-accent-ink"
              >
                Work &amp; Case Studies
              </Link>

              <Link
                href="/technologies"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-ink hover:text-accent-ink"
              >
                Technologies Stack
              </Link>

              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-ink hover:text-accent-ink"
              >
                About Us (UK + Pakistan Teams)
              </Link>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-ink hover:text-accent-ink"
              >
                Contact Us
              </Link>

              <div className="pt-2 flex flex-col gap-2">
                <Link
                  href="/contact?type=quote"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-[2px] text-xs font-bold bg-jet text-paper"
                >
                  Get a Free Quote
                </Link>
                <Link
                  href="/contact?type=consultation"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center py-3 rounded-[2px] text-xs font-semibold text-jet hover:bg-em border border-rule-strong"
                >
                  Book Free Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
