import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import Natvar  from "./Natvar.jsx"
import Jumbotron  from "./Jumbotron.jsx"
import Cartas from "./Cartas.jsx"
import Footer  from "./Footer.jsx"
//create your first component

const Home = () => {
	return (
		<>
		<Natvar/>
		<Jumbotron/>
		<Cartas/>
		<Footer/>
		
		</>
	);
};

export default Home;