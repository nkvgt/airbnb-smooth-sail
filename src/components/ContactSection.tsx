import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Bitte geben Sie Ihren Namen ein.").max(100),
  email: z.string().trim().email("Bitte geben Sie eine gültige E-Mail-Adresse ein.").max(255),
  phone: z.string().trim().min(1, "Bitte geben Sie Ihre Telefonnummer ein.").max(30),
  propertySize: z.string().trim().max(100),
  message: z.string().trim().max(2000),
});

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", propertySize: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    toast.success("Vielen Dank für Ihre Anfrage. Wir melden uns innerhalb von 24 Stunden.");
    setForm({ name: "", email: "", phone: "", propertySize: "", message: "" });
    setErrors({});
  };

  const fieldClass = "bg-card border-border font-body text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary focus:border-primary";

  return (
    <section id="kontakt" className="py-24 md:py-32">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="max-w-xl mx-auto">
          <p className="text-muted-foreground font-body text-sm tracking-[0.2em] uppercase mb-4">
            Kontakt
          </p>
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-4 leading-tight">
            Lassen Sie uns sprechen.
          </h2>
          <p className="text-muted-foreground font-body text-base mb-2">
            Wir melden uns innerhalb von 24 Stunden bei Ihnen.
          </p>
          <p className="text-muted-foreground font-body text-sm mb-12">
            Oder schreiben Sie uns direkt:{" "}
            <a href="mailto:info@vogthospitality.com" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">
              info@vogthospitality.com
            </a>
          </p>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Input name="name" placeholder="Name *" value={form.name} onChange={handleChange} className={fieldClass} />
              {errors.name && <p className="text-destructive text-sm mt-1 font-body">{errors.name}</p>}
            </div>
            <div>
              <Input name="email" type="email" placeholder="E-Mail *" value={form.email} onChange={handleChange} className={fieldClass} />
              {errors.email && <p className="text-destructive text-sm mt-1 font-body">{errors.email}</p>}
            </div>
            <div>
              <Input name="phone" placeholder="Telefonnummer *" value={form.phone} onChange={handleChange} className={fieldClass} />
              {errors.phone && <p className="text-destructive text-sm mt-1 font-body">{errors.phone}</p>}
            </div>
            <div>
              <Input name="propertySize" placeholder="Objektgröße (optional)" value={form.propertySize} onChange={handleChange} className={fieldClass} />
            </div>
            <div>
              <Textarea name="message" placeholder="Ihre Nachricht (optional)" value={form.message} onChange={handleChange} className={`${fieldClass} min-h-[120px]`} />
            </div>
            <Button type="submit" size="lg" className="w-full font-display font-semibold text-base py-6">
              Jetzt unverbindlich anfragen
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
