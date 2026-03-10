import { motion } from "framer-motion";
import { MessageSquare, Key, Sparkles, BarChart3, Wrench, TrendingUp } from "lucide-react";

const services = [
  {
    icon: MessageSquare,
    title: "Gästekommunikation & Buchungsmanagement",
    description: "Professionelle Betreuung Ihrer Gäste von der Anfrage bis zur Bewertung.",
  },
  {
    icon: Key,
    title: "Check-in / Check-out Organisation",
    description: "Reibungslose An- und Abreise durch koordinierte Schlüsselübergabe.",
  },
  {
    icon: Sparkles,
    title: "Reinigung & Wäschemanagement",
    description: "Zuverlässige Reinigung und frische Wäsche nach jedem Aufenthalt.",
  },
  {
    icon: BarChart3,
    title: "Marketing & Listing-Optimierung",
    description: "Strategische Positionierung für maximale Sichtbarkeit und Auslastung.",
  },
  {
    icon: Wrench,
    title: "Wartung & Handwerkerkoordination",
    description: "Schnelle Reaktion bei Reparaturen und vorausschauende Instandhaltung.",
  },
  {
    icon: TrendingUp,
    title: "Reporting & Umsatzsteigerung",
    description: "Transparente Berichte und datenbasierte Strategien für höhere Einnahmen.",
  },
];

const ServicesSection = () => {
  return (
    <section id="leistungen" className="py-24 md:py-32 bg-muted">
      <div className="container mx-auto px-6 lg:px-16">
        <p className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase mb-4">
          Leistungen
        </p>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-16 leading-tight">
          Was wir für Sie übernehmen.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.2, ease: "easeOut", delay: index * 0.08 }}
              className="bg-card p-8 border border-border"
            >
              <service.icon className="w-6 h-6 text-foreground mb-5" strokeWidth={1.5} />
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
