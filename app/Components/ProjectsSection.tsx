import ProjectCard from "./ProjectCard";
import SliderSection from "./SliderSection";
import Sensitive from "./Sensitive";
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
      node: (
        <Sensitive when={project.isSensitive}>
          <ProjectCard project={project} />
        </Sensitive>
      ),
    }))}
    seeAll={{ href: "/Projects", label: "See all projects" }}
  />
);

export default ProjectsSection;
