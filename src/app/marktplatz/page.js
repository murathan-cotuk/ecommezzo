import { Art, Hero, Page, Panels, Rise, Sunrise, Tunnel } from '../../components/site/Blocks';
import Link from 'next/link';

export default function Marktplatz() {
  return (
    <Page>
      <Hero title="Ihr Sortiment auf den großen Marktplätzen" text="Amazon, eBay, Otto und Zalando: Wir richten Ihre Präsenz ein, pflegen Ihre Angebote und steuern die Werbung." art={<Art kind="boxes" labels="Amazon,Otto,Zalando,eBay" />}>
        <Link className="btn" href="/kontakt">Marktplatz-Analyse anfragen</Link>
      </Hero>
      <Panels title="Jeder Marktplatz hat eigene Regeln" items={[
        { id: 'amazon', tone: 'web', heading: 'Amazon', text: 'Von der ersten Listung bis zur laufenden Kampagne betreuen wir Ihren Auftritt vollständig.', list: ['Listing-Optimierung', 'Amazon PPC', 'Bewertungsmanagement', 'Beratung zu FBA'], art: <Art kind="rank" />, href: '/marketing#amazon-ppc', more: 'Mehr zu Amazon PPC' },
        { id: 'otto-zalando', tone: 'mar', heading: 'Otto und Zalando', text: 'Für Mode, Beauty und Lifestyle: Marktplätze mit hohen Ansprüchen an Daten und Bilder.', list: ['Anbindung als Partner', 'Produktdaten und Bilder', 'Markenauftritt', 'Sortimentspflege'], art: <Art kind="boxes" labels="Mode,Beauty,Wohnen,Sport" /> },
        { id: 'ebay', tone: 'gold', heading: 'eBay', text: 'Reichweite für Neuware, Restposten und Ersatzteile, mit einem Shop, der nach Ihnen aussieht.', list: ['eBay-Shop', 'Angebotsformate', 'Anzeigen', 'Verkauf an Geschäftskunden'], art: <Art kind="bars" /> },
        { id: 'international', tone: 'mkt', heading: 'International', text: 'Neue Länder über Marktplätze erschließen, die dort schon jeder kennt.', list: ['Auswahl der Märkte', 'Übersetzung und Anpassung', 'Rechtliche Vorgaben', 'Schrittweiser Ausbau'], art: <Art kind="orbit" labels="DE,FR,IT,ES,UK,US" /> },
      ]} />
      <Rise title="Alles im Blick" items={[
        { heading: 'Auswertung', text: 'Umsatz, Werbekosten und Wettbewerb über alle Marktplätze hinweg.' },
        { heading: 'Produktstart', text: 'Neue Artikel mit guten Inhalten, Startkampagne und klarem Zeitplan einführen.' },
        { heading: 'Eigener Shop', text: 'Marktplätze bringen Reichweite. Ihr Shop baut die Marke auf. Wir verbinden beides.' },
      ]} />
      <Tunnel title="Ihr Weg auf den Marktplatz" steps={[
        ['Analyse', 'Wir prüfen Sortiment, Marge und Wettbewerb.'],
        ['Strategie', 'Wir wählen Marktplätze, Artikel und Ziele aus.'],
        ['Umsetzung', 'Listings und Kampagnen gehen live und werden laufend verbessert.'],
        ['Ausbau', 'Was funktioniert, wächst: mehr Artikel, mehr Länder.'],
      ]} />
      <Sunrise title="Wo soll Ihr Produkt stehen?" text="Wir sehen uns Ihr Sortiment an und sagen Ihnen, welcher Marktplatz dazu passt. Die Erstberatung ist kostenlos." />
    </Page>
  );
}
