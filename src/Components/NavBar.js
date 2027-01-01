import React, { useState, useEffect } from "react";
import "./NavBar.scss";
import { Squash as Hamburger } from "hamburger-react";
import pdf from "./Images/Scottjiang_resume_2022.pdf";

const MENU_OPTIONS = [
	{
		id: "about",
		ref: "#about",
		name: "About",
		target: "_self",
	},
	{
		id: "experience",
		ref: "#experience",
		name: "Experience",
		target: "_self",
	},
	{
		id: "projects",
		ref: "#projects",
		name: "Projects",
		target: "_self",
	},
	{
		id: "contact",
		ref: "#contact",
		name: "Contact",
		target: "_self",
	},
	{
		id: "resume",
		ref: pdf,
		name: "Resume",
		target: "_blank",
		isResume: true,
	},
];

const NavBar = (props) => {
	const [scrolled, setScrolled] = useState(false);
	const [activeSection, setActiveSection] = useState("");

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY >= 20);

			const sectionIds = ["about", "experience", "projects", "contact"];
			let current = "";
			for (const id of sectionIds) {
				const el = document.getElementById(id);
				if (el) {
					const rect = el.getBoundingClientRect();
					if (rect.top <= 140) {
						current = id;
					}
				}
			}
			setActiveSection(current);
		};

		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<nav className={scrolled ? "Navigation scroll" : "Navigation"} aria-label="Main navigation">
			<div className="nav-inner">
				<div className="leftSide">
					<a href="#top" className="home">
						scott <span className="brand-accent">江</span>
					</a>
				</div>
				<div className="rightSide">
					<div className="Options">
						<div className="compact">
							<Hamburger
								toggled={props.menu}
								onToggle={() => props.showMenu()}
								size={24}
								color="#f8fafc"
								label="Toggle menu"
							/>
						</div>
						{MENU_OPTIONS.map((option) => (
							<a
								key={option.name}
								href={option.ref}
								target={option.target}
								rel={option.target === "_blank" ? "noreferrer" : undefined}
								className={[
									option.isResume ? "resume-btn" : "nav-link",
									activeSection === option.id ? "active" : "",
								]
									.filter(Boolean)
									.join(" ")}
							>
								{option.name}
							</a>
						))}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default NavBar;
