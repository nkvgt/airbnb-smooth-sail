import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="relative z-10 container mx-auto px-6 lg:px-16">
        <div className="max-w-2xl">
          <p className="text-primary-foreground/60 font-body text-sm tracking-[0.2em] uppercase mb-6">
            [LOGO VOGT HOSPITALITY SERVICES]
          </p>
          <h1 className="font-display font-semibold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
            Stressfrei.<br />
            Professionell.<br />
            Profitabel.
          </h1>
          <p className="text-primary-foreground/70 font-body text-lg md:text-xl max-w-md mb-10 leading-relaxed">
            Wir übernehmen das Management Ihrer Ferienimmobilie — damit Sie sich auf das Wesentliche konzentrieren können.
          </p>
          <Button variant="hero" size="lg" className="text-base px-10 py-6" onClick={scrollToContact}>
            Jetzt unverbindlich anfragen
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
