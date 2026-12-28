import { Art, Hero, Page, Panels, Rise, Sunrise, Tunnel } from '../../components/site/Blocks';
import Link from 'next/link';

const SHOTS = [['/site/megaman3.webp', 'Produktübersicht im Megaman-Shop'], ['/site/megaman1.webp', 'Startseite des Megaman-Shops auf dem Smartphone'], ['/site/megaman2.webp', 'Hoodie-Kategorie im Megaman-Shop']];

const FAQ = [
  ['Welche Kanäle passen zu meinem Shop?', 'Das hängt davon ab, wie Ihre Kunden suchen. Wer schon weiß, was er will, sucht bei Google oder Amazon. Produkte, die man erst entdecken muss, funktionieren oft besser auf Instagram, Facebook oder TikTok. Wir klären das in der Analyse, bevor Budget fließt.'],
  ['Wann sehe ich Ergebnisse?', 'Anzeigen liefern schnell erste Daten, brauchen aber Zeit zum Lernen. Suchmaschinenoptimierung wirkt langsamer und dafür nachhaltiger. Wir vereinbaren vorab, woran wir den Fortschritt messen.'],
  ['Wie behalte ich den Überblick?', 'Sie bekommen verständliche Berichte: was ausgegeben wurde, was es gebracht hat und was wir als Nächstes ändern.'],
];

export default function Marketing() {
  return (
    <Page>
      <Hero title="Marketing, das Ihren Umsatz wachsen lässt" text="Von der Google-Suche bis zum Instagram-Feed: Wir bringen die richtigen Besucher in Ihren Shop und zeigen Ihnen, was es bringt." art={<Art kind="bars" />}>
        <Link className="btn" href="/kontakt">Potenzial besprechen</Link>
      </Hero>
      <Panels title="Sichtbar, wo Ihre Kunden sind" items={[
        { id: 'seo', tone: 'gold', heading: 'SEO', text: 'Damit Ihr Shop gefunden wird, auch wenn keine Anzeige läuft.', list: ['Keyword-Analyse', 'Technisches SEO', 'Content-Strategie', 'Linkaufbau'], art: <Art kind="rank" /> },
        { id: 'google-ads', tone: 'mar', heading: 'Google Ads', text: 'Anzeigen für Menschen, die bereits nach Ihrem Produkt suchen.', list: ['Google Shopping', 'Suchanzeigen', 'Display-Netzwerk', 'YouTube'], art: <Art kind="boxes" labels="Suche,Shopping,Display,YouTube" /> },
        { id: 'social-media', tone: 'web', heading: 'Social Media', text: 'Kampagnen auf Facebook, Instagram und TikTok, die Ihr Produkt in den Alltag Ihrer Zielgruppe bringen.', list: ['Meta-Anzeigen', 'TikTok-Marketing', 'Retargeting', 'Social Commerce'], art: <Art kind="phones" images={SHOTS} /> },
        { id: 'amazon-ppc', tone: 'mkt', heading: 'Amazon PPC', text: 'Werbung direkt neben dem Kaufen-Button, abgestimmt auf Ihre Marge.', list: ['Sponsored Products', 'Sponsored Brands', 'Sponsored Display', 'Listing-Optimierung'], art: <Art kind="funnel" />, href: '/marktplatz', more: 'Mehr zu Marktplätzen' },
      ]} />
      <Rise title="Erst verstehen, dann werben" items={[
        { id: 'target-audience', heading: 'Zielgruppen\u00adanalyse', text: 'Wer kauft bei Ihnen, warum und auf welchem Weg? Daraus entstehen klare Käuferprofile.' },
        { heading: 'Tracking und Berichte', text: 'Wir messen, welcher Kanal Umsatz bringt, und verschieben Budget dorthin.' },
        { heading: 'Conversion-Optimierung', text: 'A/B-Tests und bessere Produktseiten machen aus mehr Besuchern mehr Käufer.' },
      ]} />
      <Tunnel title="So arbeiten wir" steps={[
        ['Analyse', 'Wir sehen uns Zahlen, Markt und Zielgruppe an.'],
        ['Kampagne', 'Strategie, Motive und Texte entstehen passend zu Ihrer Marke.'],
        ['Optimierung', 'Wir starten, testen Varianten und behalten, was funktioniert.'],
        ['Wachstum', 'Sie sehen die Ergebnisse, und wir planen den nächsten Schritt.'],
      ]} />
      <section className="plain-sec">
        <h2 className="big">Häufige Fragen</h2>
        <div className="faq">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>
      <Sunrise title="Bereit für mehr Umsatz?" />
    </Page>
  );
}
