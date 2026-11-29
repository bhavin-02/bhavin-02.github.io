import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { URLS } from "../constants/constants";
import { profile } from "../data/portfolio";

const navItems = [
  { id: "about", label: "About", index: "01" },
  { id: "experience", label: "Experience", index: "02" },
  { id: "work", label: "Work", index: "03" },
  { id: "skills", label: "Skills", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];

export function ModernNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const lenis = useLenis();

  const go = useMemo(
    () => (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      setIsOpen(false);
      if (lenis) {
        // The sheet stops Lenis while it is open; resume before scrolling.
        lenis.start();
        lenis.scrollTo(el, { offset: -64 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [lenis],
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Stop the page behind the mobile sheet, and let Escape close it.
  useEffect(() => {
    if (isOpen) lenis?.stop();
    else lenis?.start();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, lenis]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-paper">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <button
            onClick={() => go("hero")}
            className="flex items-baseline gap-2.5 text-left"
          >
            <span className="font-display text-[15px] font-semibold tracking-tight">
              {profile.name}
            </span>
            <span className="label hidden sm:inline">
              MERN &amp; React Native
            </span>
          </button>

          <nav className="hidden items-center gap-7 xl:flex">
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => go(item.id)}
                  className={`label link-line flex items-center gap-2 ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span
                    className={`h-1 w-1 rounded-full bg-accent transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-5">
            <span className="hidden items-center gap-2 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="label text-ink">Available for work</span>
            </span>
            <a
              href={URLS.GOOGLE_DOCS_RESUME}
              target="_blank"
              rel="noreferrer"
              className="label link-line hidden text-ink md:inline-flex"
            >
              Google Docs ↗
            </a>
            <button
              onClick={() => setIsOpen(true)}
              className="label flex items-center gap-2 text-ink xl:hidden"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu className="h-4 w-4" />
              Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col bg-paper xl:hidden"
          >
            <div className="container-x flex h-16 shrink-0 items-center justify-between border-b border-line">
              <span className="font-display text-[15px] font-semibold tracking-tight">
                {profile.name}
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="label flex items-center gap-2 text-ink"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
                Close
              </button>
            </div>

            <div className="container-x flex flex-1 flex-col justify-between overflow-y-auto py-8">
              <nav className="flex flex-col">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => go(item.id)}
                    className="flex items-baseline justify-between border-b border-line py-4 text-left"
                  >
                    <span className="display text-4xl">{item.label}</span>
                    <span className="label">{item.index}</span>
                  </button>
                ))}
              </nav>

              <div className="space-y-5 pt-10">
                <a
                  href={`mailto:${URLS.EMAIL}`}
                  className="link-line inline-block text-lg"
                >
                  {URLS.EMAIL}
                </a>
                <div className="meta flex flex-wrap gap-x-5 gap-y-2">
                  <a href={URLS.LINKED_IN} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                  <a href={URLS.GITHUB} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <a href={`tel:${URLS.PHONE_NUMBER.replaceAll(" ", "")}`}>
                    {URLS.PHONE_NUMBER}
                  </a>
                </div>
                <p className="label">Ahmedabad, IN · Open to work</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
