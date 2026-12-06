import { useState, useEffect } from "react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Writing", href: "#thought-leadership" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-background/80 backdrop-blur-md border-border py-4 shadow-sm" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => handleScrollTo(e, "#hero")}
          className="flex items-center gap-3"
          aria-label="Ajay Kumar Sharma, Solution Architect. Back to top"
        >
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center bg-primary font-mono text-sm font-medium text-primary-foreground">
            AS
          </span>
          <span className="text-lg font-medium tracking-tight">Ajay Kumar Sharma</span>
          <span aria-hidden="true" className="mono-label hidden text-muted-foreground lg:inline">Solution Architect</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <Button variant="default" size="sm" asChild>
            <a href="#contact" onClick={(e) => handleScrollTo(e, "#contact")}>Hire Me</a>
          </Button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          type="button"
          className="md:hidden p-2"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border p-4 shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-sm font-medium py-2 border-b border-border/50 last:border-0"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 pt-2">
              <Button variant="ghost" size="icon" asChild>
                <a href="https://github.com/ajkusharma" target="_blank" rel="noopener noreferrer" aria-label="Ajay Sharma on GitHub"><Github className="w-5 h-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="https://www.linkedin.com/in/ajay-sharma-developer" target="_blank" rel="noopener noreferrer" aria-label="Ajay Sharma on LinkedIn"><Linkedin className="w-5 h-5"/></a>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <a href="mailto:ajaysharma006@gmail.com" aria-label="Email Ajay Sharma"><Mail className="w-5 h-5"/></a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
