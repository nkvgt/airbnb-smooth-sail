import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navigation = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const linkClass = "text-primary-foreground/70 font-body text-sm cursor-pointer hover:text-primary-foreground/90 transition-colors";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-sm">
      <div className="container mx-auto px-6 lg:px-16 flex items-center justify-between h-16">
        <p className="font-display font-semibold text-primary-foreground text-base tracking-tight">
          Vogt Hospitality
        </p>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          <span onClick={() => scrollTo("ueber-uns")} className={linkClass}>Über uns</span>
          <span onClick={() => scrollTo("leistungen")} className={linkClass}>Leistungen</span>
          <span onClick={() => scrollTo("fallstudie")} className={linkClass}>Fallstudie</span>
          <span onClick={() => scrollTo("kontakt")} className={linkClass}>Kontakt</span>
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-primary-foreground">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-primary/95 backdrop-blur-sm px-6 pb-6 space-y-4">
          <span onClick={() => scrollTo("ueber-uns")} className={`${linkClass} block`}>Über uns</span>
          <span onClick={() => scrollTo("leistungen")} className={`${linkClass} block`}>Leistungen</span>
          <span onClick={() => scrollTo("fallstudie")} className={`${linkClass} block`}>Fallstudie</span>
          <span onClick={() => scrollTo("kontakt")} className={`${linkClass} block`}>Kontakt</span>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
