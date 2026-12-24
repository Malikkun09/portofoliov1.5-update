import projects from '@src/constants/projects';

const projectsLinks = projects.slice(0, 6).map((project) => ({
  title: project.title,
  href: project.link,
  isNew: Boolean(project.isNew),
  featured: Boolean(project.featured),
}));

export default projectsLinks;
