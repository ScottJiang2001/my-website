import React from "react";
import Header from "./Header";
import "./Contact.scss";
import { contacts } from "./Images/SkillsLogos";

const Contact = () => {
	return (
		<section className="Contact" id="contact">
			<Header Section="Contact" />
			<p className="contact-subtitle">
				Feel free to reach out — always happy to connect!
			</p>
			<div className="contactLogos">
				{contacts.map((contact) => (
					<a
						key={contact.label}
						href={contact.link}
						target={contact.link.startsWith("mailto:") ? undefined : "_blank"}
						rel={contact.link.startsWith("mailto:") ? undefined : "noreferrer"}
						aria-label={contact.label}
						title={contact.label}
						className="contact-icon-btn"
					>
						{contact.logo}
					</a>
				))}
			</div>
		</section>
	);
};

export default Contact;
