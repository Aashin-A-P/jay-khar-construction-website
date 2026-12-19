import type { Project } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'Residential Elevations',
    slug: 'residential-elevations',
    category: 'Residential',
    location: 'South India',
    project_year: 2025,
    short_description: 'A curated gallery of independent home, duplex, and family residence elevation concepts.',
    description:
      'Residential elevation concepts prepared for a range of client briefs, including modern homes, traditional residences, compact frontage studies, duplex-style layouts, balconies, verandahs, parking, and facade variations suited to different site conditions.',
    featured: true,
    status: 'published',
    images: [],
  },
  {
    id: 2,
    title: 'Commercial Elevations',
    slug: 'commercial-elevations',
    category: 'Commercial',
    location: 'Kanyakumari District',
    project_year: 2024,
    short_description: 'Office and commercial frontage concepts designed for visibility, circulation, and daily use.',
    description:
      'Commercial and office elevation concepts with practical facade treatment, stronger street presence, and planning suited for repeated everyday use. The gallery includes office-style buildings and multi-level frontage studies.',
    featured: true,
    status: 'published',
    images: [],
  },
  {
    id: 3,
    title: 'Church Elevations',
    slug: 'church-elevations',
    category: 'Churches',
    location: 'Tamil Nadu',
    project_year: 2023,
    short_description: 'Church and worship-space elevation concepts with towers, landmark entries, and strong identity.',
    description:
      'Church elevation work exploring tower proportions, central entry treatment, nave frontage, ornamentation, and landmark identity while keeping construction practicality in view.',
    featured: true,
    status: 'published',
    images: [],
  },
];

export function getProjects() {
  return projects.filter((project) => project.status !== 'draft' && !project.archive);
}

export function getArchivedProjects() {
  return projects.filter((project) => project.status !== 'draft' && project.archive);
}

export function getProject(slug: string) {
  return projects.filter((project) => project.status !== 'draft').find((project) => project.slug === slug || String(project.id) === slug) ?? null;
}
