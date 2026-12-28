import Project from '../../../components/site/Project';

export const metadata = {
  title: 'Metropol Agency: Website für die Textilbranche | ecommezzo',
  description: 'Die Website der Metropol Agency aus der Textilbranche, gestaltet und umgesetzt von ecommezzo.',
};

export default function Metropol() {
  return <Project title="Metropol Agency" text="Ein moderner Webauftritt für die Textilbranche." url="https://metropol-tr.net/" logo={['/site/metropol.png', 'Logo der Metropol Agency']} next={['/projekte/moongirl', 'Moongirl Lingerie']} />;
}
