import React from "react";
import Dashboard from "./pages/dashboard/Dashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Project } from "./pages/project/Project";

function App() {

	return (
		<Router>
			<Routes>
				<Route path="/" element={<Dashboard />} />
				<Route path="/project" element={<Project />} />
				{/* Add more routes here as needed */}
			</Routes>
		</Router>
	);
}

export default App;