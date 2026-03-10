import { motion } from "framer-motion";

const CaseStudySection = () => {
  return (
    <section id="fallstudie" className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <p className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase mb-4">
          Fallstudie
        </p>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-6 leading-tight">
          Ergebnisse, die überzeugen.
        </h2>
        <p className="text-muted-foreground font-body text-base mb-12 max-w-2xl">
          Modernes 65 m² Zwei-Zimmer-Apartment in C-Lage — optimiert durch bessere Fotos,
          Beschreibungstexte und professionelle Gästekommunikation.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Auslastung", value: "+10 %", sub: "58 % → 68 %" },
            { label: "Umsatz", value: "+348 €", sub: "pro Monat" },
            { label: "Bewertung", value: "+0,5 ★", sub: "4,2 → 4,7 Sterne" },
          ].map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: i * 0.08 }}
              className="bg-card border border-border p-6 text-center"
            >
              <p className="text-muted-foreground font-body text-xs uppercase tracking-widest mb-2">
                {kpi.label}
              </p>
              <p className="font-display font-semibold text-2xl text-foreground mb-1">
                {kpi.value}
              </p>
              <p className="text-muted-foreground font-body text-sm">{kpi.sub}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-muted-foreground/60 font-body text-xs mt-8 italic">
          * Basierend auf familiengeführtem Beispielobjekt. Ergebnisse können variieren.
        </p>
      </div>
    </section>
  );
};

export default CaseStudySection;
