import Project from '../../../components/site/Project';

export const metadata = {
  title: 'Kinetiq PhysioMed: Website für Physiotherapie | ecommezzo',
  description: 'Die Website von Kinetiq PhysioMed spricht Patienten, Pflegeheime und Bewerber an, mit Online-Terminbuchung und Design für Smartphones.',
};

export default function KinetiqPhysioMed() {
  return (
    <Project
      title="Kinetiq PhysioMed" text="Eine WordPress-Website für Physiotherapie, die Patienten, Pflegeheime und Bewerber gleichermaßen anspricht." url="https://kinetiq-physiomed.de"
      images={[['/site/kinetiqss3.webp', 'Abschnitt der mobilen Website'], ['/site/kinetiqss1.webp', 'Mobile Startseite von Kinetiq PhysioMed'], ['/site/kinetiqss2.webp', 'Informationen und Bewertungen auf dem Smartphone']]}
      reel={{ src: '/KinetiqPhysioMed/KinetiqMobile.mp4', label: 'Rundgang durch die mobile Website', heading: 'Mit einem Tipp zum Termin', text: 'Auf dem Smartphone führt jeder Abschnitt zur nächsten sinnvollen Handlung.', list: ['Layout für alle Bildschirmgrößen', 'Kurze Ladezeiten unterwegs', 'Große, gut erreichbare Schaltflächen'] }}
      features={[
        { heading: 'Terminbuchung', text: 'Patienten buchen online, ohne anzurufen.' },
        { heading: 'Drei Zielgruppen', text: 'Eigene Wege für Patienten, Pflegeheime und Bewerber.' },
        { heading: 'SEO', text: 'Bessere Sichtbarkeit in der Suche.' },
        { heading: 'Ladezeit', text: 'Schnell auf jedem Gerät.' },
      ]}
      quote={['„Ecommezzo hat unsere Website komplett transformiert.“', 'Rene G., Co-Founder, Kinetiq PhysioMed']}
      next={['/projekte/metropol', 'Metropol Agency']}
    />
  );
}
