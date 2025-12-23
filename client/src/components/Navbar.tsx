import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  const navLinks = [
    { name: "Inicio", id: "home" },
    { name: "Sobre Nosotros", id: "about" },
    { name: "Menú", id: "menu" },
    { name: "Galería", id: "gallery" },
    { name: "Reservas", id: "reservations" },
    { name: "Contacto", id: "contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled
          ? "bg-background/95 backdrop-blur-md py-2 border-white/10 shadow-lg"
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => scrollToSection("home")}
        >
          <span className="text-2xl md:text-3xl font-serif font-bold text-primary tracking-tighter">
            CHILA
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors hover:text-primary",
                activeSection === link.id ? "text-primary" : "text-foreground/80"
              )}
            >
              {link.name}
            </button>
          ))}
          <Button 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-white transition-colors"
            onClick={() => scrollToSection("reservations")}
          >
            Reservar
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center gap-4">
          <a href="tel:04163584675" className="text-primary">
            <Phone className="h-5 w-5" />
          </a>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-white/10 w-[300px]">
              <div className="flex flex-col gap-8 mt-10">
                {navLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => scrollToSection(link.id)}
                    className="text-xl font-serif text-left hover:text-primary transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
                <Button 
                  className="w-full bg-primary hover:bg-primary/90 text-white mt-4"
                  onClick={() => scrollToSection("reservations")}
                >
                  Reservar Mesa
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
