import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";

const data = [
  { name: "Auslastung", vorher: 58, nachher: 68, unit: "%" },
  { name: "Umsatz", vorher: 1740, nachher: 2088, unit: "€" },
  { name: "Bewertung", vorher: 4.2, nachher: 4.7, unit: "★" },
];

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* KPI Cards */}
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

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-card border border-border p-6"
          >
            <p className="font-display font-semibold text-sm text-foreground mb-4">
              Vorher / Nachher Vergleich
            </p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                  barCategoryGap="30%"
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="hsl(220, 13%, 83%)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: "hsl(218, 11%, 45%)", fontSize: 12, fontFamily: "Inter" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(0, 0%, 100%)",
                      border: "1px solid hsl(220, 13%, 83%)",
                      borderRadius: "4px",
                      fontFamily: "Inter",
                      fontSize: "13px",
                    }}
                    formatter={(value: number, name: string) => [
                      value,
                      name === "vorher" ? "Vorher" : "Nachher",
                    ]}
                  />
                  <Legend
                    formatter={(value: string) =>
                      value === "vorher" ? "Vorher" : "Nachher"
                    }
                    wrapperStyle={{ fontFamily: "Inter", fontSize: "12px" }}
                  />
                  <Bar dataKey="vorher" radius={[2, 2, 0, 0]} fill="hsl(220, 13%, 83%)" />
                  <Bar dataKey="nachher" radius={[2, 2, 0, 0]} fill="hsl(217, 44%, 19%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        <p className="text-muted-foreground/60 font-body text-xs mt-8 italic">
          * Basierend auf familiengeführtem Beispielobjekt. Ergebnisse können variieren.
        </p>
      </div>
    </section>
  );
};

export default CaseStudySection;
