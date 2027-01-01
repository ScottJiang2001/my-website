import React from "react";
import Typed from "react-typed";
import { skillStrings } from "./Images/SkillsLogos";
import "./Intro.scss";

const Intro = () => {
	return (
		<section className="Intro">
			<div className="intro-badge">
				<span className="status-dot" />
				<span>Software Development Engineer @ Amazon</span>
			</div>
			<h1>
				Hey, I&apos;m <span className="name-gradient">Scott Jiang</span>{" "}
				<span className="wave" role="img" aria-label="waving hand">
					👋
				</span>
			</h1>
			<p className="intro-subtitle">
				Thanks for stopping by. I&apos;m a Vancouver-based software engineer who
				loves building anything related to{" "}
				<span className="typed-highlight">
					<Typed
						strings={skillStrings}
						typeSpeed={50}
						backSpeed={40}
						backDelay={1200}
						loop
					/>
				</span>
			</p>
			<div className="intro-actions">
				<a href="#experience" className="btn-primary">
					View Experience
				</a>
				<a href="#projects" className="btn-secondary">
					Explore Projects
				</a>
				<a href="#contact" className="btn-ghost">
					Get in Touch
				</a>
			</div>
		</section>
	);
};

export default Intro;
