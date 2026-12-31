"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import "./Navbar.css";

// ── Types & Data ──────────────────────────────────────────────────────

type MenuId = "solutions" | "industries";

const MENU_ORDER: readonly MenuId[] = ["solutions", "industries"];
const PANEL_PAD = 20;

const PLAIN_LINKS = [
  { label: "News", href: "/news" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
] as const;

const SOLUTION_CARDS = [
  {
    title: "Air-Gapped Deployment",
    description: "Open-source models running offline on your hardware.",
    image: "/nav/air-gapped.jpg",
    href: "/#solutions",
  },
  {
    title: "On-Prem Fine-Tuning",
    description: "Trained on your data for 20-40% better accuracy.",
    image: "/nav/fine-tuning.jpg",
    href: "/#solutions",
  },
] as const;

const INDUSTRY_ITEMS = [
  {
    title: "Defense & Intel",
    description: "Tactical AI for classified, disconnected networks.",
    image: "/nav/defense.jpg",
    href: "/#industries",
  },
  {
    title: "Banking & Finance",
    description: "Sovereign AI with zero third-party exposure.",
    image: "/nav/banking.jpg",
    href: "/#industries",
  },
  {
    title: "Healthcare",
    description: "HIPAA-ready clinical AI inside hospital walls.",
    image: "/nav/healthcare.jpg",
    href: "/#industries",
  },
  {
    title: "Critical Infrastructure",
    description: "Offline intelligence for grids, water, and energy.",
    image: "/nav/infrastructure.jpg",
    href: "/#industries",
  },
] as const;

// ── Main Component ────────────────────────────────────────────────────

export default function Navbar() {
  const pathname = usePathname();

  // Desktop morphing dropdown state
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [activeIndustry, setActiveIndustry] = useState(0);

  // Mobile drawer state
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<MenuId | null>(null);

  // Refs for frame-exact morphing (reflow + CSS custom properties)
  const navRef = useRef<HTMLElement>(null);
  const ddRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<MenuId, HTMLButtonElement | null>>({
    solutions: null,
    industries: null,
  });
  const panelRefs = useRef<Record<MenuId, HTMLDivElement | null>>({
    solutions: null,
    industries: null,
  });
  const currentRef = useRef<MenuId | null>(null);
  const hoverPreviewRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const place = useCallback((id: MenuId) => {
    const navEl = navRef.current;
    const ddEl = ddRef.current;
    const triggerEl = triggerRefs.current[id];
    const panelEl = panelRefs.current[id];
    if (!navEl || !ddEl || !triggerEl || !panelEl) return;

    const panelW = panelEl.offsetWidth;
    const panelH = panelEl.offsetHeight;
    const navRect = navEl.getBoundingClientRect();
    const triggerRect = triggerEl.getBoundingClientRect();

    // Line the panel text up with its trigger text, clamped to the viewport.
    const rawLeft = triggerRect.left - PANEL_PAD;
    const clampedViewportX = Math.max(
      12,
      Math.min(rawLeft, window.innerWidth - panelW - 12)
    );
    const parentLeft = (ddEl.offsetParent as HTMLElement | null)
      ? (ddEl.offsetParent as HTMLElement).getBoundingClientRect().left
      : navRect.left;

    ddEl.style.setProperty("--x", `${clampedViewportX - parentLeft}px`);
    ddEl.style.setProperty("--w", `${panelW}px`);
    ddEl.style.setProperty("--h", `${panelH}px`);
  }, []);

  const closeDropdown = useCallback(() => {
    cancelClose();
    const ddEl = ddRef.current;
    const prev = currentRef.current;
    if (ddEl) ddEl.classList.remove("open");
    if (prev) {
      panelRefs.current[prev]?.removeAttribute("data-state");
    }
    currentRef.current = null;
    hoverPreviewRef.current = false;
    setOpenMenu(null);
  }, [cancelClose]);

  const scheduleClose = useCallback(
    (ms = 140) => {
      cancelClose();
      closeTimerRef.current = setTimeout(() => {
        closeDropdown();
      }, ms);
    },
    [cancelClose, closeDropdown]
  );

  const openDropdown = useCallback(
    (id: MenuId, fromHover = false) => {
      cancelClose();
      const ddEl = ddRef.current;
      const nextPanel = panelRefs.current[id];
      if (!ddEl || !nextPanel) return;
      if (currentRef.current === id) {
        if (!fromHover) hoverPreviewRef.current = false;
        return;
      }

      const prev = currentRef.current;

      if (!prev) {
        // First open: snap position/size, scale from 0.97 -> 1 with blur fade-in.
        ddEl.classList.add("instant", "snap");
        MENU_ORDER.forEach((m) => {
          const p = panelRefs.current[m];
          if (!p) return;
          p.classList.add("snap");
          p.removeAttribute("data-state");
        });
        place(id);
        void ddEl.offsetWidth;
        ddEl.classList.remove("snap");
        MENU_ORDER.forEach((m) => {
          panelRefs.current[m]?.classList.remove("snap");
        });
        ddEl.classList.add("open");
        requestAnimationFrame(() => {
          ddEl.classList.remove("instant");
        });
      } else {
        // Switch between menus: directional slide + container morph.
        const dir =
          MENU_ORDER.indexOf(id) > MENU_ORDER.indexOf(prev) ? 1 : -1;
        const prevPanel = panelRefs.current[prev];
        if (prevPanel) {
          prevPanel.setAttribute(
            "data-state",
            dir > 0 ? "exit-left" : "exit-right"
          );
        }
        nextPanel.classList.add("snap");
        nextPanel.setAttribute(
          "data-state",
          dir > 0 ? "exit-right" : "exit-left"
        );
        void ddEl.offsetWidth;
        nextPanel.classList.remove("snap");
        place(id);
      }

      nextPanel.setAttribute("data-state", "active");
      currentRef.current = id;
      hoverPreviewRef.current = fromHover;
      setOpenMenu(id);
    },
    [cancelClose, place]
  );

  const toggleDropdown = (id: MenuId) => {
    if (currentRef.current === id) {
      if (hoverPreviewRef.current) {
        // Clicking a hover-previewed trigger pins it open instead of closing.
        hoverPreviewRef.current = false;
        return;
      }
      closeDropdown();
    } else {
      openDropdown(id, false);
    }
  };

  // Escape, outside pointerdown, and resize handlers
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (currentRef.current) {
        const triggerToFocus = triggerRefs.current[currentRef.current];
        closeDropdown();
        triggerToFocus?.focus();
      }
      if (menuOpen) {
        setMenuOpen(false);
        setMobileExpanded(null);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (currentRef.current && navRef.current && target && !navRef.current.contains(target)) {
        closeDropdown();
      }
    };

    const onResize = () => {
      if (currentRef.current) {
        place(currentRef.current);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      cancelClose();
    };
  }, [cancelClose, closeDropdown, menuOpen, place]);

  const handleNavFocusOut = (e: React.FocusEvent<HTMLElement>) => {
    const nextTarget = e.relatedTarget as Node | null;
    if (nextTarget && !e.currentTarget.contains(nextTarget)) {
      scheduleClose(0);
    }
  };

  const triggerClass = (id: MenuId) =>
    `flex items-center gap-1 px-2 lg:px-3 py-1.5 rounded-md text-xs lg:text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
      openMenu === id
        ? "bg-white/15 text-white"
        : "text-white/70 hover:text-white"
    }`;

  return (
    <>
      {/* ── Left: Logo ─────────────────────────────── */}
      <div className="absolute top-2 sm:top-3 md:top-5 -left-4 sm:-left-1 md:left-0 z-30 overflow-hidden h-10 sm:h-14 md:h-20 flex items-center">
        <Link href="/">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Origin AI.png"
            alt="Origin AI - AI for the Air-Gapped Economy"
            width="600"
            height="400"
            className="h-28 sm:h-36 md:h-48 w-auto -my-4 sm:-my-6 md:-my-8"
          />
        </Link>
      </div>

      {/* ── Center: Origin AI Nav Pill + Morphing Dropdown ── */}
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="nav-dd-scope hidden md:flex absolute top-5 left-1/2 -translate-x-1/2 z-30"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") cancelClose();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") scheduleClose(140);
        }}
        onBlur={handleNavFocusOut}
      >
        {/* Origin AI's existing liquid-glass pill */}
        <div className="liquid-glass flex items-center gap-0.5 lg:gap-1 rounded-xl px-1.5 lg:px-2 py-1.5 lg:py-2">
          <button
            ref={(el) => {
              triggerRefs.current.solutions = el;
            }}
            type="button"
            aria-expanded={openMenu === "solutions"}
            aria-controls="p-solutions"
            className={triggerClass("solutions")}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") openDropdown("solutions", true);
            }}
            onClick={() => toggleDropdown("solutions")}
          >
            Solutions
            <ChevronDown size={13} className="nav-chevron mt-px" aria-hidden="true" />
          </button>

          <button
            ref={(el) => {
              triggerRefs.current.industries = el;
            }}
            type="button"
            aria-expanded={openMenu === "industries"}
            aria-controls="p-industries"
            className={triggerClass("industries")}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") openDropdown("industries", true);
            }}
            onClick={() => toggleDropdown("industries")}
          >
            Industries
            <ChevronDown size={13} className="nav-chevron mt-px" aria-hidden="true" />
          </button>

          {PLAIN_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") scheduleClose(60);
                }}
                className={`flex items-center gap-0.5 px-2 lg:px-3 py-1.5 rounded-md text-xs lg:text-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Hover bridge across the 10px gap while a dropdown is open */}
        {openMenu && (
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-full h-3"
          />
        )}

        {/* Shared morphing dropdown container */}
        <div ref={ddRef} className="nav-dd">
          {/* Panel A: Solutions (2 photo cards) */}
          <div
            ref={(el) => {
              panelRefs.current.solutions = el;
            }}
            id="p-solutions"
            className="nav-dd-panel nav-panel-solutions"
          >
            {SOLUTION_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="nav-card"
                onClick={closeDropdown}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={card.image} alt="" />
                <strong>{card.title}</strong>
                <span>{card.description}</span>
              </Link>
            ))}
          </div>

          {/* Panel B: Industries (4 rows + crossfading preview image) */}
          <div
            ref={(el) => {
              panelRefs.current.industries = el;
            }}
            id="p-industries"
            className="nav-dd-panel nav-panel-industries"
          >
            <div className="nav-d-list">
              {INDUSTRY_ITEMS.map((item, idx) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`nav-d-item${activeIndustry === idx ? " is-active" : ""}`}
                  onPointerEnter={() => setActiveIndustry(idx)}
                  onFocus={() => setActiveIndustry(idx)}
                  onClick={closeDropdown}
                >
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </Link>
              ))}
            </div>
            <div className="nav-d-media" aria-hidden="true">
              {INDUSTRY_ITEMS.map((item, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={item.image}
                  src={item.image}
                  alt=""
                  className={activeIndustry === idx ? "is-active" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* ── Right: CTA + Mobile toggle ─────────────── */}
      <div className="absolute top-2 sm:top-3 md:top-5 right-2 sm:right-6 md:right-8 z-30 flex items-center gap-2 sm:gap-3">
        <Link
          href="/contact"
          className="hidden md:block bg-white text-black text-xs lg:text-sm font-medium px-3 lg:px-4 py-2 lg:py-2.5 rounded-full hover:bg-white/90 transition-colors whitespace-nowrap"
        >
          Contact Us
        </Link>

        <button
          type="button"
          className="md:hidden liquid-glass text-white p-2 rounded-lg"
          onClick={() => {
            setMenuOpen((prev) => !prev);
            setMobileExpanded(null);
          }}
          aria-label={menuOpen ? "Close menu" : "Toggle menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* ── Mobile Menu (Origin AI liquid-glass drawer) ── */}
      {menuOpen && (
        <div className="nav-dd-scope absolute top-[52px] sm:top-[68px] left-3 right-3 sm:left-4 sm:right-4 z-40 md:hidden">
          <div className="liquid-glass rounded-2xl p-3 sm:p-4">
            <div className="flex flex-col gap-0.5 sm:gap-1">
              {/* Solutions accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "solutions"}
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "solutions" ? null : "solutions"
                    )
                  }
                  className="flex items-center justify-between w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-sm text-white/70 hover:text-white transition-colors"
                >
                  Solutions
                  <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                </button>
                {mobileExpanded === "solutions" && (
                  <div className="flex flex-col gap-1 pl-3 pb-1.5">
                    {SOLUTION_CARDS.map((card) => (
                      <Link
                        key={card.title}
                        href={card.href}
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileExpanded(null);
                        }}
                        className="px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/[0.065] hover:text-white transition-colors"
                      >
                        {card.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Industries accordion */}
              <div>
                <button
                  type="button"
                  aria-expanded={mobileExpanded === "industries"}
                  onClick={() =>
                    setMobileExpanded((prev) =>
                      prev === "industries" ? null : "industries"
                    )
                  }
                  className="flex items-center justify-between w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-sm text-white/70 hover:text-white transition-colors"
                >
                  Industries
                  <ChevronDown size={14} className="nav-chevron" aria-hidden="true" />
                </button>
                {mobileExpanded === "industries" && (
                  <div className="flex flex-col gap-1 pl-3 pb-1.5">
                    {INDUSTRY_ITEMS.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={() => {
                          setMenuOpen(false);
                          setMobileExpanded(null);
                        }}
                        className="px-3 py-2 rounded-lg text-sm text-white/80 hover:bg-white/[0.065] hover:text-white transition-colors"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {PLAIN_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg text-sm transition-colors ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "text-white/70 hover:text-white"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="flex gap-2 mt-1.5 sm:mt-2 pt-2.5 sm:pt-3 border-t border-white/10">
                <Link
                  href="/contact"
                  className="flex-1 text-center bg-white text-black text-sm font-medium px-4 py-2.5 rounded-full hover:bg-white/90 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
