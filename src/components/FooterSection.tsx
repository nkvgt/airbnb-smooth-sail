import { Mail, Phone } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="bg-primary py-16">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-display font-semibold text-xl text-primary-foreground mb-2">
              [LOGO VOGT HOSPITALITY SERVICES]
            </p>
            <p className="text-primary-foreground/50 font-body text-sm">
              Professionelles Airbnb-Management
            </p>
          </div>
          <div className="space-y-3">
            <p className="font-display font-semibold text-sm text-primary-foreground mb-3">Kontakt</p>
            <a href="mailto:info@vogthospitality.at" className="flex items-center gap-2 text-primary-foreground/70 font-body text-sm">
              <Mail className="w-4 h-4" strokeWidth={1.5} />
              info@vogthospitality.at
            </a>
            <a href="tel:+436601234567" className="flex items-center gap-2 text-primary-foreground/70 font-body text-sm">
              <Phone className="w-4 h-4" strokeWidth={1.5} />
              +43 660 1234567
            </a>
          </div>
          <div>
            <p className="font-display font-semibold text-sm text-primary-foreground mb-3">Impressum</p>
            <p className="text-primary-foreground/50 font-body text-xs leading-relaxed">
              Vogt Hospitality Services<br />
              Musterstraße 1, 1010 Wien<br />
              Österreich<br />
              UID-Nr.: ATU00000000
            </p>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-primary-foreground/40 font-body text-xs">
            © {new Date().getFullYear()} Vogt Hospitality Services. Alle Rechte vorbehalten.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-primary-foreground/40 font-body text-xs hover:text-primary-foreground/60">
              Datenschutz
            </a>
            <a href="#" className="text-primary-foreground/40 font-body text-xs hover:text-primary-foreground/60">
              Impressum
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
