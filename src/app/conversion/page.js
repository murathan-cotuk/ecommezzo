import { Art, Hero, Page, Rise, Sunrise, Tunnel } from '../../components/site/Blocks';
import Calculator from '../../components/site/Calculator';

const RATES = [['E-Commerce', '2–3 %'], ['SaaS', '3–5 %'], ['Lead-Generierung', '2–4 %'], ['Content und News', '1–2 %'], ['Finanzdienstleistungen', '5–10 %']];

export default function Conversion() {
  return (
    <Page>
      <Hero title="Conversion Rate Rechner" text="Wie viele Ihrer Besucher kaufen wirklich? Zwei Zahlen genügen." art={<Art kind="funnel" />}>
        <a className="btn" href="#rechner">Jetzt berechnen</a>
      </Hero>
      <section id="rechner" className="plain-sec"><Calculator /></section>
      <section className="plain-sec pair" style={{ paddingTop: 0 }}>
        <div>
          <h2>Was die Conversion Rate aussagt</h2>
          <p>Sie zeigt, welcher Anteil Ihrer Besuche zum Ziel führt, zum Beispiel zu einem Kauf oder einer Anfrage.</p>
          <p><strong>Conversions ÷ Sitzungen × 100 = Conversion Rate</strong></p>
          <p>Ein Beispiel: Bei 30.000 Sitzungen und 900 Bestellungen liegt die Conversion Rate bei 3 %.</p>
        </div>
        <div>
          <h2>Grobe Richtwerte</h2>
          <dl className="rates" style={{ marginTop: 28 }}>{RATES.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
          <p>Preis, Zielgruppe und Besucherquelle verschieben diese Werte stark. Vergleichen Sie sich vor allem mit sich selbst.</p>
        </div>
      </section>
      <Rise title="Drei Begriffe, die Sie kennen sollten" items={[
        { heading: 'Sitzungen', text: 'Jeder Besuch zählt einzeln, auch wenn dieselbe Person mehrmals kommt. In Google Analytics endet eine Sitzung nach 30 Minuten ohne Aktivität.' },
        { heading: 'Conversions', text: 'Käufe und Anfragen sind die großen Ziele. Ein gefüllter Warenkorb oder eine Newsletter-Anmeldung sind Schritte dorthin.' },
        { heading: 'Nutzer', text: 'Gezählt werden meist Geräte oder Browser, nicht Menschen. Handy und Laptop können also zwei Nutzer sein.' },
      ]} />
      <Tunnel title="So funktioniert ein A/B-Test" steps={[
        ['Vermuten', 'Was könnte Besucher vom Kauf abhalten?'],
        ['Gestalten', 'Sie bauen eine zweite Variante der Seite.'],
        ['Testen', 'Ein Teil der Besucher sieht A, der andere B.'],
        ['Entscheiden', 'Die Variante mit dem besseren Ergebnis bleibt.'],
      ]} />
      <Sunrise title="Holen Sie mehr aus Ihren Besuchern" text="Wir sehen uns Ihren Shop an und zeigen, wo Käufer verloren gehen. Die Erstberatung ist kostenlos." label="Analyse anfragen" />
    </Page>
  );
}
