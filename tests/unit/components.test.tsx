import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRoutesStub } from 'react-router';
import { describe, expect, it } from 'vitest';
import { CvMenu } from '~/components/layout/CvMenu';
import { ProjectCard } from '~/components/project/ProjectCard';
import { Certifications, formatDate } from '~/components/sections/Certifications';
import { Projects } from '~/components/sections/Projects';
import { certifications } from '~/content/certifications';
import { getProject, publishedProjects } from '~/content/projects';

function renderAt(path: string, element: React.ReactNode) {
  const Stub = createRoutesStub([{ path: '*', Component: () => <>{element}</> }]);
  return render(<Stub initialEntries={[path]} />);
}

describe('ProjectCard', () => {
  it('affiche le badge phare et le lien vers l’étude de cas', () => {
    renderAt('/', <ProjectCard project={getProject('financial-fraud-detection')!} />);
    expect(screen.getByText('Projet phare')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Lire l’étude de cas/ })).toHaveAttribute(
      'href',
      '/projets/financial-fraud-detection',
    );
  });

  it('met la démo en premier et précise le rôle pour Parchemin Réussite', () => {
    renderAt('/', <ProjectCard project={getProject('parchemin-reussite')!} />);
    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', 'https://parchemin-reussite.vercel.app/');
    expect(screen.getByText('Pour l’association TEPOMO')).toBeInTheDocument();
    expect(screen.getByText(/Mon rôle/)).toBeInTheDocument();
  });

  it('s’affiche en anglais sous /en', () => {
    renderAt('/en', <ProjectCard project={getProject('crous-monitor')!} />);
    expect(screen.getByRole('link', { name: /Read the case study/ })).toHaveAttribute(
      'href',
      '/en/projects/crous-monitor',
    );
  });
});

describe('Projects', () => {
  it('filtre les projets et reflète le filtre dans les boutons', async () => {
    const user = userEvent.setup();
    renderAt('/', <Projects />);
    const list = () => screen.getAllByRole('article');
    expect(list()).toHaveLength(publishedProjects().length);

    const group = screen.getByRole('group', { name: 'Filtrer les projets' });
    await user.click(within(group).getByRole('button', { name: 'Avec un vrai commanditaire' }));
    expect(
      within(group).getByRole('button', { name: 'Avec un vrai commanditaire' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(list().map((a) => a.id)).toEqual([
      'projet-casascore',
      'projet-parchemin-reussite',
      'projet-hello-commerce-data-analysis',
    ]);
  });

  it('applique le filtre présent dans l’URL', () => {
    renderAt('/?filtre=ia-data', <Projects />);
    const ids = screen.getAllByRole('article').map((a) => a.id);
    expect(ids).toContain('projet-financial-fraud-detection');
    expect(ids).not.toContain('projet-crous-monitor');
  });
});

describe('CvMenu', () => {
  it('s’ouvre, propose les deux CV et se ferme avec Échap', async () => {
    const user = userEvent.setup();
    renderAt('/', <CvMenu label="CV" />);
    const button = screen.getByRole('button', { name: /CV/ });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    const downloads = screen.getAllByRole('link', { name: /Télécharger/ });
    expect(downloads).toHaveLength(2);
    expect(downloads[0]).toHaveAttribute('download');

    await user.keyboard('{Escape}');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });
});

describe('Certifications', () => {
  it('affiche chaque certification avec son PDF et les compétences attestées', () => {
    renderAt('/', <Certifications />);
    expect(screen.getByRole('heading', { level: 2, name: 'Certifications' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(certifications.length);

    const oracle = screen.getByRole('article', { name: /Agentic AI/ });
    expect(within(oracle).getByText('Oracle University')).toBeInTheDocument();
    expect(within(oracle).getByText('7 décembre 2028')).toBeInTheDocument();
    expect(within(oracle).getByText(/Agents IA/)).toBeInTheDocument();
    const link = within(oracle).getByRole('link', { name: /Voir le certificat/ });
    expect(link).toHaveAttribute(
      'href',
      '/certifications/oracle-agentic-ai-foundations-associate.pdf',
    );
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('s’affiche en anglais sous /en', () => {
    renderAt('/en', <Certifications />);
    expect(screen.getAllByRole('link', { name: /View certificate/ })).toHaveLength(
      certifications.length,
    );
  });

  it('formate les dates sans dépendre du fuseau horaire', () => {
    expect(formatDate('2026-12-07', 'fr')).toBe('7 décembre 2026');
    expect(formatDate('2026-12-07', 'en')).toBe('7 December 2026');
  });
});
