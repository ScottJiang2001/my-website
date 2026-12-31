import React, { useState } from "react";
import "./ExperienceCard.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown } from "@fortawesome/free-solid-svg-icons";

const ExperienceCard = (props) => {
    const [expand, setExpand] = useState(false);

    return (
        <div className={expand ? "ExperienceCard Expand" : "ExperienceCard"}>
            <div
                className="companyAndInfo"
                onClick={() => setExpand(!expand)}
                role="button"
                tabIndex={0}
                aria-expanded={expand}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setExpand(!expand);
                    }
                }}
            >
                <div className="companyLogo">
                    <a
                        href={props.link}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <img src={props.logo} alt={props.companyName} />
                    </a>
                </div>
                <div className="information">
                    <p>
                        <b>
                            <a
                                href={props.link}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {props.companyName}
                            </a>
                        </b>{" "}
                        - {props.position}
                    </p>
                    <p>{props.date}</p>
                </div>
                <div className="icon">
                    <FontAwesomeIcon
                        icon={faAngleDown}
                        size="xl"
                        className={expand ? "arrow up" : "arrow"}
                    />
                </div>
            </div>
            <div className="description-wrapper">
                <div className="description">
                    <div className="description-content">
                        <p>{props.description}</p>
                        {props.skills && props.skills.length > 0 && (
                            <div className="skills">
                                {props.skills.map((skill, index) => (
                                    <span key={index}>{skill}</span>
                                ))}
                            </div>
                        )}
                        {props.location && (
                            <p className="location">{props.location}</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExperienceCard;