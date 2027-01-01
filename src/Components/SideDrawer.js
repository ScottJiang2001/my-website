import React from "react";
import "./SideDrawer.scss";
import pdf from "./Images/Scottjiang_resume_2022.pdf";

const MENU_OPTIONS = [
	{ ref: "#about", name: "About", target: "_self" },
	{ ref: "#experience", name: "Experience", target: "_self" },
	{ ref: "#projects", name: "Projects", target: "_self" },
	{ ref: "#contact", name: "Contact", target: "_self" },
	{ ref: pdf, name: "Resume", target: "_blank", isResume: true },
];

const SideDrawer = (props) => {
	return (
		<aside
			className={props.show ? "dropDown" : "dropDown hide"}
			aria-hidden={!props.show}
		>
			{MENU_OPTIONS.map((option) => (
				<a
					key={option.name}
					href={option.ref}
					target={option.target}
					rel={option.target === "_blank" ? "noreferrer" : undefined}
					className={option.isResume ? "drawer-resume" : undefined}
					onClick={props.showMenu}
				>
					{option.name}
				</a>
			))}
		</aside>
	);
};

export default SideDrawer;
