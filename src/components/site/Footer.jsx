import Link from 'next/link';
import Newsletter from './Newsletter';

const GROUPS = [
  ['Leistungen', [['/webdesign', 'Webdesign und Onlineshops'], ['/webdesign#shoprelaunch', 'Shop-Relaunch'], ['/marktplatz', 'Marktplätze'], ['/conversion', 'Conversion-Rechner'], ['/softwares', 'Software']]],
  ['Marketing', [['/marketing#seo', 'Suchmaschinenoptimierung'], ['/marketing#social-media', 'Social Media'], ['/marketing#amazon-ppc', 'Amazon PPC'], ['/marketing#target-audience', 'Zielgruppenanalyse']]],
  ['Kontakt', [['/kontakt', 'Gespräch vereinbaren'], ['mailto:service@ecommezzo.com', 'service@ecommezzo.com'], ['https://www.instagram.com/ecommezzo/', 'Instagram'], ['https://tr.linkedin.com/company/ecommezzo', 'LinkedIn']]],
];

export default function Footer() {
  return (
    <footer className="site-foot">
      <img src="/site/logo.png" alt="Ecommezzo Consulting &amp; Agency" width="206" height="413" loading="lazy" />
      <Newsletter />
      <nav aria-label="Fußzeile">
        {GROUPS.map(([title, links]) => (
          <div key={title}><h2>{title}</h2><ul>{links.map(([href, label]) => <li key={href}>{href.startsWith('/') ? <Link href={href}>{label}</Link> : <a href={href}>{label}</a>}</li>)}</ul></div>
        ))}
      </nav>
      <p className="legal-links"><span>© {new Date().getFullYear()} Ecommezzo</span><Link href="/impressum">Impressum</Link><Link href="/datenschutz">Datenschutz</Link></p>
      <p className="credit">„helia“ ist ein Gestaltungsbeispiel, kein Kundenprojekt. Fotos darin: Liubava Fedoryshyn, YU Carla, ESMA, Jocelyn Morales, Lisa Amann, Krisztian Tabori, syahmi syahir und Lunyon auf Unsplash.</p>
    </footer>
  );
}
