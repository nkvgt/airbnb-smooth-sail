import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const Datenschutz = () => {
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
        <div className="max-w-2xl mx-auto prose-custom">
          <h1 className="font-display font-semibold text-3xl md:text-4xl text-foreground mb-10">Datenschutzerklärung</h1>
          <div className="space-y-8 font-body text-muted-foreground text-base leading-relaxed">
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">1. Allgemeine Hinweise</h2>
              <p>Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">2. Verantwortlicher</h2>
              <p>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
              <p className="mt-3">
                Nikolas Vogt<br />
                Vogt Hospitality Services<br />
                E-Mail: <a href="mailto:info@vogthospitality.com" className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors">info@vogthospitality.com</a>
              </p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">3. Erhebung und Speicherung personenbezogener Daten</h2>
              <p>Beim Besuch dieser Website werden automatisch Informationen durch den Server erfasst (sogenannte Server-Logfiles). Dies sind insbesondere:</p>
              <ul className="list-disc list-inside mt-3 space-y-1">
                <li>IP-Adresse</li>
                <li>Datum und Uhrzeit der Anfrage</li>
                <li>Browsertyp und Browserversion</li>
                <li>Betriebssystem</li>
                <li>Referrer URL</li>
              </ul>
              <p className="mt-3">Diese Daten dienen der technischen Bereitstellung und Sicherheit der Website und werden nicht mit anderen Datenquellen zusammengeführt.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">4. Hosting</h2>
              <p>Diese Website wird bei Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA gehostet.</p>
              <p className="mt-3">Vercel verarbeitet personenbezogene Daten (z.&nbsp;B. IP-Adressen) zur Bereitstellung und Sicherheit der Website. Die Datenverarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer sicheren und effizienten Bereitstellung der Website).</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">5. Domain-Hosting</h2>
              <p>Die Domain dieser Website wird über IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Deutschland verwaltet. Dabei können technische Daten im Rahmen der Bereitstellung verarbeitet werden.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">6. Kontaktformular</h2>
              <p>Wenn Sie uns über das Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen gespeichert.</p>
              <p className="mt-3">Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.</p>
              <p className="mt-3">Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) oder Art. 6 Abs. 1 lit. f DSGVO.</p>
              <p className="mt-3">Je nach eingesetztem Formular-Backend (z.&nbsp;B. Formspree oder vergleichbare Dienste) können die Daten an externe Dienstleister übermittelt werden.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">7. E-Mail-Weiterleitung</h2>
              <p>Für den Empfang von E-Mails nutzen wir einen Weiterleitungsdienst (ImprovMX). Dabei werden eingehende E-Mails technisch verarbeitet und an ein internes Postfach weitergeleitet.</p>
              <p className="mt-3">Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">8. Ihre Rechte</h2>
              <p>Sie haben jederzeit das Recht auf:</p>
              <ul className="list-disc list-inside mt-3 space-y-1">
                <li>Auskunft über Ihre gespeicherten Daten</li>
                <li>Berichtigung unrichtiger Daten</li>
                <li>Löschung Ihrer Daten (Art. 17 DSGVO)</li>
                <li>Einschränkung der Verarbeitung</li>
                <li>Widerspruch gegen die Verarbeitung</li>
                <li>Datenübertragbarkeit</li>
              </ul>
              <p className="mt-3">Hierzu können Sie sich jederzeit an uns wenden.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">9. Beschwerderecht</h2>
              <p>Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.</p>
            </section>
            <section>
              <h2 className="font-display font-semibold text-xl text-foreground mb-3">10. Änderungen</h2>
              <p>Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht.</p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Datenschutz;
