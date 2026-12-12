import ProjectCard from "./ProjectCard";
import SliderSection from "./SliderSection";
import { orderedProjects } from "./projectsData";

// Home page: projects in a sliding row.
const ProjectsSection = () => (
  <SliderSection
    id="projects"
    eyebrow="Projects"
    title="Things I've built"
    description="Full-stack apps, machine learning, and client projects. Click a project for the details."
    items={orderedProjects.map((project) => ({
      key: project.slug,
      node: <ProjectCard project={project} />,
    }))}
    seeAll={{ href: "/Projects", label: "See all projects" }}
  />
);

export default ProjectsSection;
