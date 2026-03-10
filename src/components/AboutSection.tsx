const AboutSection = () => {
  return (
    <section id="ueber-uns" className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 md:col-span-7">
            <p className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase mb-4">
              Über uns
            </p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-8 leading-tight">
              Ihr Eigentum verdient<br />professionelles Management.
            </h2>
            <div className="space-y-5 text-muted-foreground font-body text-base leading-relaxed max-w-xl">
              <p>
                Vogt Hospitality Services ist auf das professionelle Management von Ferienimmobilien spezialisiert. 
                Unsere Erfahrung basiert auf dem erfolgreichen Betrieb eines familiengeführten Beispielobjekts — 
                dort haben wir unsere Prozesse perfektioniert, bevor wir sie für weitere Eigentümer geöffnet haben.
              </p>
              <p>
                Als Co-Hosting-Partner betreuen wir Ihre Immobilie ganzheitlich: von der Gästekommunikation 
                über Reinigung und Wartung bis hin zur strategischen Vermarktung. 
                Vertrauen entsteht durch Ergebnisse, nicht durch Versprechen.
              </p>
            </div>
          </div>
          <div className="col-span-12 md:col-span-5 hidden md:flex items-center justify-end">
            <div className="w-px h-48 bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
