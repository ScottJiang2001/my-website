import React from "react";
import "./ProjectCard.scss";
import { linkLogo, githubLogo } from "./Images/SkillsLogos";

const ProjectCard = (props) => {
	const renderLinks = () => {
		return (
			<div className="links">
				{props.devpost && (
					<a
						href={props.devpost}
						target="_blank"
						rel="noreferrer"
						className="project-link"
					>
						<span>Devpost</span>
						{linkLogo()}
					</a>
				)}
				{props.github && (
					<a
						href={props.github}
						target="_blank"
						rel="noreferrer"
						className="project-link"
					>
						<span>GitHub</span>
						{githubLogo()}
					</a>
				)}
			</div>
		);
	};

	return (
		<article className="ProjectCard">
			<div className="projectImageWrapper">
				<img src={props.logo} alt={props.name} className="projectImage" />
			</div>
			<div className="projectDescription">
				<div className="projectText">
					<h3>{props.name}</h3>
					<p>{props.description}</p>
				</div>
				<div className="skillsAndLinks">
					<div className="skills">
						{props.skills.map((skill) => (
							<span key={skill}>{skill}</span>
						))}
					</div>
					{renderLinks()}
				</div>
			</div>
		</article>
	);
};

export default ProjectCard;
