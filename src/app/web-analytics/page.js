import { Hero, Page, Rise, Sunrise } from '../../components/site/Blocks';

export const metadata = {
  title: 'Web Analytics für Onlineshops | ecommezzo',
  description: 'Tracking, Auswertung und verständliche Berichte: Wir zeigen Ihnen, was auf Ihrer Website passiert und was Umsatz bringt.',
};

export default function WebAnalytics() {
  return (
    <Page>
      <Hero title="Web Analytics" text="Verstehen Sie, was Besucher auf Ihrer Website tun und was davon Umsatz bringt." />
      <Rise title="Aus Daten werden Entscheidungen" items={[
        { heading: 'Einrichtung', text: 'Google Analytics 4 und Search Console, sauber konfiguriert und mit Einwilligung.' },
        { heading: 'Auswertung', text: 'Welche Kanäle, Seiten und Produkte tragen zum Umsatz bei?' },
        { heading: 'Verbesserung', text: 'Aus den Erkenntnissen entstehen konkrete Tests und Änderungen.' },
      ]} />
      <Sunrise title="Was sagen Ihre Zahlen?" />
    </Page>
  );
}
