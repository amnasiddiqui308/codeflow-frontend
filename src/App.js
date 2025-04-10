import React from "react";
import Dashboard from "./pages/dashboard/Dashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Project } from "./pages/project/Project";
import { Board } from "./pages/kanban/Board";

function App() {

	return (
		<Router>
			<Routes>
				<Route path="/" element={<Dashboard />} />
				<Route path="/project" element={<Project />} />
				{/* Add more routes here as needed */}
				<Route path="/board" element={<Board />} />
			</Routes>
		</Router>
	);
}

export default App;