import React from "react";
import Dashboard from "./pages/dashboard/Dashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Project } from "./pages/project/Project";
import { Board } from "./pages/kanban/Board";
import LoginPage from "./pages/login/Login";
import SignupPage from "./pages/signup/Signup";

function App() {

	return (
		<Router>
			<Routes>
				<Route path="/" element={<Dashboard />} />
				<Route path="/project" element={<Project />} />
				{/* Add more routes here as needed */}
				<Route path="/board" element={<Board />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/signup" element={<SignupPage />} />
				{/* Add more routes here as needed */}
			</Routes>
		</Router>
	);
}

export default App;