import Project from '../../../components/site/Project';

export const metadata = {
  title: 'Megaman Fashion: Shopify-Shop für Streetwear | ecommezzo',
  description: 'Wie der Shopify-Shop von Megaman Jeans aussieht: für Smartphones entworfen, mit klaren Kategorien und schnellem Checkout.',
};

export default function Megaman() {
  return (
    <Project
      title="Megaman Fashion" text="Ein Shopify-Shop für Denim, Hoodies und Holzfällerhemden, so direkt wie die Marke selbst." url="https://megamanjeans.de/"
      images={[['/site/megaman1.webp', 'Startseite auf dem Smartphone'], ['/site/megaman2.webp', 'Kategorie Hoodies'], ['/site/megaman3.webp', 'Produktübersicht']]}
      reel={{ src: '/Megaman/MegamanMobile.mp4', label: 'Rundgang durch den mobilen Shop', heading: 'Für das Smartphone entworfen', text: 'Wer Streetwear kauft, hat meist das Handy in der Hand. Deshalb beginnt der Entwurf dort.', list: ['Produktseiten für kleine Bildschirme', 'Checkout mit Apple Pay und PayPal', 'Warenkorb und Navigation für den Daumen'] }}
      features={[
        { heading: 'Shopify-Shop', text: 'Warenkorb, Checkout und Bestellverwaltung aus einem System.' },
        { heading: 'Zahlungsarten', text: 'Klarna, PayPal, Apple Pay und Google Pay.' },
        { heading: 'SEO', text: 'Produktseiten, die in der Suche gefunden werden.' },
        { heading: 'Ladezeit', text: 'Optimierte Bilder und schlanker Code.' },
      ]}
      quote={['„Professionelle Betreuung von Anfang bis Ende. Unser Shopify Shop läuft perfekt!“', 'Önder G., Marketing Director, Megaman Fashion']}
      next={['/projekte/kinetiq-physiomed', 'Kinetiq PhysioMed']}
    />
  );
}
