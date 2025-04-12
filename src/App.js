import React from "react";
import Dashboard from "./pages/dashboard/Dashboard";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from "./context/AuthContext";
import LoadingRoute from "./components/layouts/LoadingRoute";
import { Project } from "./pages/project/Project";
import { Board } from "./pages/kanban/Board";
import LoginPage from "./pages/login/Login";
import SignupPage from "./pages/signup/Signup";

function App() {

	return (
		<Router>
			<AuthProvider>
				<Routes>
					<Route path="/" element={<LoginPage />} />
					<Route path="/login" element={<LoginPage />} />
					<Route path="/signup" element={<SignupPage />} />

					{/* Protected Routes */}
					<Route element={<LoadingRoute />}>
						<Route path="/dashboard" element={<Dashboard />} />
						<Route path="/project" element={<Project />} />
						<Route path="/board" element={<Board />} />
					</Route>

					{/* Redirect any unknown routes */}
					<Route path="*" element={<Navigate to="/" />} />
				</Routes>
			</AuthProvider>
		</Router>
	);
}

export default App;