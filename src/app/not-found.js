import Link from 'next/link';
import { Art, Hero, Page } from '../components/site/Blocks';

export const metadata = { title: 'Seite nicht gefunden | ecommezzo', robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <Page>
      <Hero title="Diese Seite gibt es nicht" text="Vielleicht wurde sie verschoben, oder in der Adresse steckt ein Tippfehler." art={<Art kind="boxes" labels="4,0,4,?" />}>
        <Link className="btn" href="/">Zur Startseite</Link>
      </Hero>
    </Page>
  );
}
