import Project from '../../../components/site/Project';

export const metadata = {
  title: 'Moongirl Lingerie | ecommezzo',
  description: 'Moongirl Lingerie über die Zusammenarbeit mit der E-Commerce-Agentur ecommezzo.',
};

export default function Moongirl() {
  return <Project title="Moongirl Lingerie" text="Eine Lingerie-Marke, die uns ihren digitalen Auftritt anvertraut." logo={['/site/moongirl.png', 'Logo von Moongirl Lingerie']} quote={['„Die beste E-Commerce Agentur, mit der wir je gearbeitet haben. Absolute Empfehlung!“', 'Anna S., Moongirl Lingerie']} next={['/projekte/megaman', 'Megaman Fashion']} />;
}
