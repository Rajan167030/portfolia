import { useState, useEffect } from "react";
import { navLinks, links } from "../constants";

export const Navbar = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  // Sync active index with scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      const sections = ["home", "about", "work", "contact"];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveIndex(i);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Icon mapping for Mobile Bottom Nav
  const getIcon = (name: string, isActive: boolean) => {
    const color = isActive ? "text-white" : "text-neutral-500";
    
    switch (name) {
      case "Home":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`size-5 transition-colors ${color}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        );
      case "About":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`size-5 transition-colors ${color}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
          </svg>
        );
      case "Work":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`size-5 transition-colors ${color}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
          </svg>
        );
      case "Contact":
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className={`size-5 transition-colors ${color}`}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
          </svg>
        );
      default: // GitHub
        return (
          <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className={`size-5 transition-colors ${color}`}>
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
          </svg>
        );
    }
  };

  return (
    <>
      {/* SVG filter for the Gooey effect */}
      <svg xmlns="http://www.w3.org/2000/svg" className="absolute w-0 h-0" width="0" height="0">
        <defs>
          <filter id="gooey-nav">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  
                      0 1 0 0 0  
                      0 0 1 0 0  
                      0 0 0 19 -9"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* ====================================================================== */}
      {/* 1. DESKTOP & TABLET NAVIGATION (Top Floating Menu)                     */}
      {/* ====================================================================== */}
      <header className="hidden sm:flex fixed left-0 right-0 top-5 z-50 justify-center px-4 w-full">
        <nav className="relative flex items-center justify-center bg-neutral-900/60 backdrop-blur-xl border border-neutral-800/80 rounded-full px-2 py-1.5 shadow-2xl transition-all duration-300">
          {/* Background Gooey Indicator Layer */}
          <div 
            className="absolute inset-y-1.5 left-2 right-2 pointer-events-none overflow-visible"
            style={{ filter: "url(#gooey-nav)" }}
          >
            <div
              className="absolute h-9 bg-emerald-500 rounded-full transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1.2)]"
              style={{
                width: "96px",
                transform: `translateX(${(hoveredIndex !== null ? hoveredIndex : activeIndex) * 104}px)`,
                left: "0px"
              }}
            />
            {Array.from({ length: navLinks.length + 1 }).map((_, i) => (
              <div
                key={i}
                className="absolute size-4 bg-emerald-500/20 rounded-full top-2.5"
                style={{
                  left: `${i * 104 + 40}px`
                }}
              />
            ))}
          </div>

          {/* Foreground Text Layer */}
          <div className="relative flex items-center justify-center gap-2">
            {navLinks.map(({ id, href, name }, index) => (
              <a
                key={id}
                href={href}
                className="relative z-10 w-24 h-9 flex items-center justify-center font-generalsans text-sm font-semibold transition-colors duration-200 text-neutral-400 hover:text-white"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setActiveIndex(index)}
              >
                {name}
              </a>
            ))}
            <a
              href={links.sourceCode}
              target="_blank"
              rel="noreferrer noopener"
              className="relative z-10 w-24 h-9 flex items-center justify-center font-generalsans text-sm font-semibold transition-colors duration-200 text-neutral-400 hover:text-white"
              onMouseEnter={() => setHoveredIndex(navLinks.length)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveIndex(navLinks.length)}
            >
              GitHub
            </a>
          </div>
        </nav>
      </header>

      {/* ====================================================================== */}
      {/* 2. MOBILE NAVIGATION (Premium Bottom Floating Dock)                    */}
      {/* ====================================================================== */}
      <div className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-[360px] pb-safe">
        <nav className="relative flex items-center justify-between bg-neutral-950/80 backdrop-blur-xl border border-neutral-900/90 rounded-2xl p-1.5 shadow-3xl">
          
          {/* Mobile Background Gooey Pill */}
          <div 
            className="absolute inset-y-1.5 left-1.5 right-1.5 pointer-events-none overflow-visible"
            style={{ filter: "url(#gooey-nav)" }}
          >
            <div
              className="absolute h-10 bg-emerald-500 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.25,0.8,0.25,1.2)]"
              style={{
                width: "calc((100% / 5) - 6px)", // Dynamic percentage width based on 5 tabs
                transform: `translateX(calc(${(hoveredIndex !== null ? hoveredIndex : activeIndex)} * 100%))`,
                left: "3px"
              }}
            />
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="absolute size-3 bg-emerald-500/10 rounded-full top-3.5"
                style={{
                  left: `calc((${i} * 100% / 5) + (100% / 10) - 6px)`
                }}
              />
            ))}
          </div>

          {/* Foreground Tab Buttons */}
          <div className="relative flex w-full items-center justify-between z-10">
            {navLinks.map(({ id, href, name }, index) => {
              const isActive = (hoveredIndex !== null ? hoveredIndex : activeIndex) === index;
              return (
                <a
                  key={id}
                  href={href}
                  className="flex flex-col items-center justify-center flex-1 py-1 gap-0.5 text-center transition-transform duration-200 active:scale-95 cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(index)}
                >
                  {getIcon(name, isActive)}
                  <span className={`text-[9px] font-bold tracking-wide transition-colors ${
                    isActive ? "text-white" : "text-neutral-500"
                  }`}>
                    {name === "Contact" ? "Chat" : name}
                  </span>
                </a>
              );
            })}

            {/* GitHub Tab */}
            {(() => {
              const isGitActive = (hoveredIndex !== null ? hoveredIndex : activeIndex) === navLinks.length;
              return (
                <a
                  href={links.sourceCode}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex flex-col items-center justify-center flex-1 py-1 gap-0.5 text-center transition-transform duration-200 active:scale-95 cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(navLinks.length)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => setActiveIndex(navLinks.length)}
                >
                  {getIcon("GitHub", isGitActive)}
                  <span className={`text-[9px] font-bold tracking-wide transition-colors ${
                    isGitActive ? "text-white" : "text-neutral-500"
                  }`}>
                    GitHub
                  </span>
                </a>
              );
            })()}
          </div>

        </nav>
      </div>
    </>
  );
};
