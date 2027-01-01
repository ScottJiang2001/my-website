import React from "react";
import Header from "./Header";
import "./Projects.scss";
import { projects } from "./Images/SkillsLogos";
import ProjectCard from "./ProjectCard";

const Projects = () => {
	return (
		<section className="Projects" id="projects">
			<Header Section="Projects" />
			<div className="projects-list">
				{projects.map((project) => (
					<ProjectCard
						key={project.name}
						logo={project.image}
						name={project.name}
						description={project.description}
						skills={project.skills}
						github={project.github}
						devpost={project.devpost}
					/>
				))}
			</div>
		</section>
	);
};

export default Projects;
