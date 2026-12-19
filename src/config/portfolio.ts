export const projectCategories = {
  residential: "Residential",
  commercial: "Commercial",
  institutional: "Institutional",
  church: "Church",
  interior: "Interior",
} as const;

type ProjectCategory = keyof typeof projectCategories;

type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  imageCount: number;
  interiorFrom?: number;
};

export const portfolio: readonly Project[] = [
  { slug: "prince-residence", title: "Prince Residence", category: "residential", imageCount: 1 },
  { slug: "bishops-house", title: "Bishop’s House", category: "institutional", imageCount: 24, interiorFrom: 2 },
  { slug: "auditor-office", title: "Auditor Office", category: "commercial", imageCount: 1 },
  { slug: "shinola-rani-residence", title: "Shinola Rani Residence", category: "residential", imageCount: 15, interiorFrom: 2 },
  { slug: "valliyur-church", title: "Valliyur Church", category: "church", imageCount: 1 },
  { slug: "suresh-eye-hospital", title: "Suresh Eye Hospital", category: "institutional", imageCount: 3 },
  { slug: "asm-store", title: "ASM Store", category: "commercial", imageCount: 1 },
  { slug: "vedra-residence", title: "Vedra Residence", category: "residential", imageCount: 3 },
  { slug: "chandran-residence", title: "Chandran Residence", category: "residential", imageCount: 1 },
  { slug: "resalraj-residence", title: "Resalraj Residence", category: "residential", imageCount: 1 },
  { slug: "novara", title: "Novara", category: "residential", imageCount: 1 },
  { slug: "vasudha", title: "Vasudha", category: "residential", imageCount: 1 },
  { slug: "aanaikulam-church", title: "Aanaikulam Church", category: "church", imageCount: 1 },
  { slug: "church-01", title: "Church 01", category: "church", imageCount: 1 },
  { slug: "karankadu-church", title: "Karankadu Church", category: "church", imageCount: 1 },
  { slug: "keezhkulam-church", title: "Keezhkulam Church", category: "church", imageCount: 1, interiorFrom: 1 },
  { slug: "kuzhithurai-lutheran-church", title: "Kuzhithurai Lutheran Church", category: "church", imageCount: 1 },
  { slug: "legion-of-mary", title: "Legion of Mary", category: "church", imageCount: 1 },
  { slug: "malayadi-lutheran-church", title: "Malayadi Lutheran Church", category: "church", imageCount: 1 },
  { slug: "mankuzhi-church", title: "Mankuzhi Church", category: "church", imageCount: 1 },
  { slug: "nalloor-church", title: "Nalloor Church", category: "church", imageCount: 1 },
  { slug: "our-lady-of-fatima-church", title: "Our Lady of Fatima Church", category: "church", imageCount: 1, interiorFrom: 1 },
  { slug: "pacode-church", title: "Pacode Church", category: "church", imageCount: 1 },
  { slug: "perunthalaikadu-church", title: "Perunthalaikadu Church", category: "church", imageCount: 1 },
  { slug: "valliyur-salvation-army-church", title: "Valliyur Salvation Army Church", category: "church", imageCount: 1 },
  { slug: "viricode-church", title: "Viricode Church", category: "church", imageCount: 1 },
];

export function projectImage(slug: string, number: number) {
  return `/portfolio/${slug}/${String(number).padStart(2, "0")}.webp`;
}

export const featuredProjects = [
  { slug: "prince-residence", image: 1 },
  { slug: "auditor-office", image: 1 },
  { slug: "bishops-house", image: 2 },
  { slug: "valliyur-church", image: 1 },
  { slug: "vedra-residence", image: 1 },
].map(({ slug, image }) => {
  const project = portfolio.find(item => item.slug === slug);
  if (!project) throw new Error(`Missing featured project: ${slug}`);

  return {
    title: project.title,
    category: project.interiorFrom && image >= project.interiorFrom ? projectCategories.interior : projectCategories[project.category],
    image: projectImage(slug, image),
  };
});
