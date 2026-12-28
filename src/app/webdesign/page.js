import { Art, Hero, Page, Panels, Sunrise, Tunnel } from '../../components/site/Blocks';
import Devices from '../../components/site/Devices';
import Link from 'next/link';

const SHOTS = [['/site/megaman1.webp', 'Startseite des Megaman-Shops auf dem Smartphone'], ['/site/megaman2.webp', 'Hoodie-Kategorie im Megaman-Shop'], ['/site/megaman3.webp', 'Produktübersicht im Megaman-Shop']];

const COMPARE = [
  ['Checkout', 'Gestaltung und Ablauf anpassbar', 'Standard-Checkout'],
  ['Automatisierung', 'Shopify Flow, Launchpad und eigene Logik', 'Shopify Flow'],
  ['Mehrere Shops', 'Zusätzliche Shops für Länder und Marken', 'Ein Shop'],
  ['Großhandel', 'Umfangreiche B2B-Funktionen', 'Grundfunktionen'],
  ['Betreuung', 'Bevorzugter Support', 'Standard-Support'],
];

export default function Webdesign() {
  return (
    <Page>
      <Hero title="Webdesign, das Schicht für Schicht überzeugt" text="Wir gestalten und entwickeln Onlineshops und Websites, die schnell laden, klar führen und zu Ihrer Marke passen." art={<Art kind="layers" />}>
        <Link className="btn" href="/kontakt">Projekt besprechen</Link>
      </Hero>
      <Panels title="Die passende Plattform für Ihr Vorhaben" items={[
        { id: 'shopify', tone: 'web', heading: 'Shopify', text: 'Für Marken, die verkaufen wollen und sich nicht um Server kümmern möchten.', list: ['Eigenes Theme statt Vorlage', 'Zahlung und Versand', 'Apps und Schnittstellen', 'Schulung für Ihr Team'], art: <Art kind="phones" images={SHOTS} /> },
        { id: 'shopify-plus', tone: 'mar', heading: 'Shopify Plus', text: 'Für Unternehmen, denen der Standard zu eng wird: mehr Länder, mehr Volumen, eigene Abläufe.', list: ['Individueller Checkout', 'Automatisierte Abläufe', 'Mehrere Länder und Währungen', 'B2B und Großhandel'], art: <Art kind="boxes" labels="Checkout,Flow,Märkte,B2B" /> },
        { id: 'wordpress', tone: 'mkt', heading: 'WordPress', text: 'Für Unternehmensseiten, Magazine und Portfolios, deren Inhalte Sie selbst pflegen.', list: ['Individuelle Themes', 'Eigene Plugins', 'WooCommerce', 'Sicherheit und Updates'], art: <Art kind="layers" /> },
        { id: 'seo', tone: 'gold', heading: 'SEO von Anfang an', text: 'Sauberer Code, kurze Ladezeiten und eine klare Struktur. Damit Google versteht, was Sie anbieten.', list: ['Technisches SEO', 'Keyword-Recherche', 'Inhalte und Metadaten', 'Analytics und Search Console'], art: <Art kind="rank" />, href: '/marketing#seo', more: 'Mehr zu SEO' },
      ]} />
      <Devices />
      <section className="plain-sec">
        <h2 className="big">Shopify oder Shopify Plus?</h2>
        <table className="sheet-table">
          <thead><tr><td /><th scope="col">Shopify Plus</th><th scope="col">Shopify</th></tr></thead>
          <tbody>{COMPARE.map(([name, plus, basic]) => <tr key={name}><th scope="row">{name}</th><td>{plus}</td><td>{basic}</td></tr>)}</tbody>
        </table>
      </section>
      <Tunnel id="shoprelaunch" title="Shop-Relaunch in vier Schritten" steps={[
        ['Analyse', 'Wir prüfen Ihren Shop und finden heraus, wo Besucher abspringen.'],
        ['Konzept', 'Struktur, Design und Technik entstehen aus Ihren Zielen.'],
        ['Umsetzung', 'Wir bauen, testen und übernehmen Produkte, Kunden und Weiterleitungen.'],
        ['Launch', 'Ihr Shop geht live, und wir verbessern ihn anhand echter Daten.'],
      ]} />
      <Sunrise title="Zeigen Sie uns Ihren Shop" />
    </Page>
  );
}
