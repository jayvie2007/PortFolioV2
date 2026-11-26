import { X, Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "../lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { name: "home", href: "#hero" },
  { name: "about", href: "#about" },
  { name: "skills", href: "#skills" },
  { name: "projects", href: "#projects" },
  { name: "contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
    <nav
      className={cn(
        "fixed top-0 w-full z-40 transition-all duration-300 font-mono",
        isScrolled
          ? "py-3 bg-background/85 backdrop-blur-md border-b border-border"
          : "py-5",
      )}
    >
      <div className="container flex items-center justify-between">
        <a className="text-lg font-bold flex items-center" href="#hero">
          <span className="text-primary">~/</span>
          <span className="text-foreground">jev</span>
          <span className="text-muted-foreground">.dev</span>
          <span className="cursor ml-1 h-[1em]" />
        </a>

        {/* Desktop Navbar */}
        <div className="hidden md:flex items-center gap-7 text-sm">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              <span className="text-primary">./</span>
              {item.name}
            </a>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Navbar */}
        <div className="md:hidden flex items-center gap-2 z-50">
          <ThemeToggle />
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-foreground"
            aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

      </div>
    </nav>

    <div
      className={cn(
        "fixed inset-0 h-screen bg-background/95 backdrop-blur-md z-30 font-mono flex flex-col items-center justify-center",
        "transition-all duration-300 md:hidden",
        isMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none",
      )}
    >
      <div className="flex flex-col gap-8 text-xl text-left">
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="text-muted-foreground hover:text-primary transition-colors duration-200"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="text-primary">$ cd </span>
            {item.name}
          </a>
        ))}
      </div>
    </div>
    </>
  );
};
