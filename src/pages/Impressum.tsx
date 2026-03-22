import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Impressum = () => {
  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-primary py-5">
        <div className="container mx-auto px-6 lg:px-16 flex items-center justify-between">
          <Link to="/" className="font-display font-semibold text-primary-foreground text-base tracking-tight">
            Vogt Hospitality Services
          </Link>
          <Link to="/" className="flex items-center gap-2 text-primary-foreground/70 font-body text-sm hover:text-primary-foreground/90 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Zurück
          </Link>
        </div>
      </nav>
      <main className="container mx-auto px-6 lg:px-16 py-16 md:py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-10">Impressum</h1>
          <div className="space-y-2 font-body text-muted-foreground text-base leading-relaxed">
            <p className="font-semibold text-foreground">Vogt &amp; Schwab GbR</p>
            <p>Nikolausstr. 26, 54317 Kasel</p>
            <p>Deutschland</p>
            <p className="mt-4">UID-Nr.: DE454046141</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Impressum;
