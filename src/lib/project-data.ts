import projectsData from '../data/projects.json';

interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  image: string;
  live: string;
  github: string;
  caseStudy: {
    overview: {
      challenge: string;
      solution: string;
      impact: string;
      client: string;
      industry: string;
      duration: string;
      teamSize: string;
    };
    challenge: string[];
    solution: string[];
    process: string[];
    results: string[];
    technical: string[];
    painPoints?: string[];
  };
  link: string;
  client: string;
  year: string;
  role: string;
  category: 'live-projects' | 'figma-converters';
  clientType: 'individual' | 'organization';
  about: string[];
  clientInfo: string[];
  challenges: string[];
  results: string[];
  businessImpact: string[];
  logo: string | null;
  resultScreenshots: string[];
}

// Convert the array format to an object format with IDs as keys
const projectData: Record<string, ProjectData> = {};
projectsData.forEach((project: any) => {
  projectData[project.id] = {
    ...project,
    // Add additional properties that the component expects
    link: project.live || '#',
    client: project.caseStudy?.overview?.client || 'Client',
    year: '2024', // Default year
    role: 'Full Stack Developer', // Default role
    category: project.id.includes('figma') ? 'figma-converters' : 'live-projects',
    clientType: (project.caseStudy?.overview?.industry?.toLowerCase() === 'individual' || !project.caseStudy?.overview?.industry) ? 'individual' : 'organization',
    about: project.description ? [project.description] : [],
    clientInfo: project.caseStudy ? [
      `Our work with ${project.caseStudy.overview.client} in the ${project.caseStudy.overview.industry} industry.`,
      `The project spanned ${project.caseStudy.overview.duration} with a team of ${project.caseStudy.overview.teamSize}.`
    ] : [],
    challenges: project.caseStudy?.challenge || [],
    results: project.caseStudy?.results || [],
    painPoints: project.caseStudy?.painPoints || [],
    businessImpact: project.caseStudy?.results || [],
    logo: project.logo || null,
    resultScreenshots:
      Array.isArray(project.resultScreenshots) && project.resultScreenshots.length > 0
        ? project.resultScreenshots
        : [
            `<img src="${project.image}" alt="${project.title} Screenshot" class="w-full h-full object-cover rounded-lg" />`
          ]
  };
});

/** Same project shape as detail-page modals — use for Case Study modal everywhere */
export function getProjectForModal(projectId: string) {
  return projectData[projectId];
}

export default projectData;
