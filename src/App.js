import React, { useState } from "react";
import "./App.scss";
import NavBar from "./Components/NavBar";
import SideDrawer from "./Components/SideDrawer";
import Backdrop from "./Components/Backdrop";
import Intro from "./Components/Intro";
import AboutMe from "./Components/AboutMe";
import Experience from "./Components/Experience";
import Projects from "./Components/Projects";
import Contact from "./Components/Contact";

function App() {
	const [showMenu, setShowMenu] = useState(false);

	return (
		<div className="App" id="top">
			<NavBar showMenu={() => setShowMenu((prev) => !prev)} menu={showMenu} />
			<SideDrawer show={showMenu} showMenu={() => setShowMenu(false)} />
			{showMenu && <Backdrop showMenu={() => setShowMenu(false)} />}
			<main className="main-content">
				<Intro />
				<AboutMe />
				<Experience />
				<Projects />
				<Contact />
			</main>
			<footer>
				<p>Designed &amp; Coded by Scott Jiang</p>
			</footer>
		</div>
	);
}

export default App;
