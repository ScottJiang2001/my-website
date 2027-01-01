import React from "react";
import "./AboutMe.scss";
import UsersLogos from ".";
import { Skills } from "./Images/SkillsLogos";
import Header from "./Header";
import scottphoto from "./Images/scott_photo.jpg";

const AboutMe = () => {
	return (
		<section className="About" id="about">
			<Header Section="About Me" />
			<div className="descriptionAndPhoto">
				<div className="description">
					<p>
						I&apos;m from Calgary, Alberta (go Flames 🔥) and studied Electrical
						Engineering at the University of British Columbia. Now based in
						Vancouver, BC, I work as a Software Development Engineer at Amazon
						on the Recurring Payments team.
					</p>
					<p>
						Outside of coding (prompting), I love hitting the gym 💪, playing
						video games 🎮, and running 🏃.
					</p>
					<p className="skills-label">Technologies I&apos;ve worked with:</p>
					<UsersLogos users={Skills} />
				</div>
				<div className="Image">
					<img src={scottphoto} alt="Scott Jiang" />
				</div>
			</div>
		</section>
	);
};

export default AboutMe;
