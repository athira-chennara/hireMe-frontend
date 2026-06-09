import { Route, Routes } from "react-router-dom";

import "./App.css";

import LoginPage from "./pages/LoginPage/LoginPage";
import SignUpPage from "./pages/SignUpPage/SignUpPage";
import MessagePage from "./pages/UserPages/MessagePage";
import LandingPage from "./pages/LandingPage/LandingPage";
import UserSideBar from "./components/SideBar/UserSideBar";
import MyApplications from "./pages/UserPages/MyApplications";
import UserDasBoardPage from "./pages/UserPages/UserDasBoardPage";
import { useLogin } from "./context/AuthContext";
import ProtectedRouter from "./components/ProtectedRouter/protectedRouter";
import JobListPage from "./pages/CompanyPages/JobListPage";
import JobSignlePage from "./pages/CompanyPages/JobSignlePage";
import AddJob from "./pages/CompanyPages/AddJob";
import FindJobs from "./pages/UserPages/FindJobs";
import JobSinglePage from "./pages/UserPages/JobSinglePage";
import UserProfile from "./pages/UserPages/UserProfile";
import CompanyProfile from "./pages/CompanyPages/CompanyProfile";
import AllApplicant from "./pages/CompanyPages/AllApplicant";

const App = () => {
	const { token } = useLogin();

	return (
		<div className={`${token ? "main-container" : "main-container-new"}`}>
			{token && <UserSideBar />}

			<Routes>
				<Route path="/" element={<LandingPage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/signUp" element={<SignUpPage />} />

				<Route element={<ProtectedRouter />}>
					<Route path="/user/find-jobs" element={<FindJobs />} />
					<Route path="/user/profile" element={<UserProfile />} />
					<Route path="/user/job/:id" element={<JobSinglePage />} />
					<Route path="/user/dashboard" element={<UserDasBoardPage />} />
					<Route path="/user/my-applications" element={<MyApplications />} />

					<Route path="/company/add-job" element={<AddJob />} />
					<Route path="/company/all-jobs" element={<JobListPage />} />
					<Route path="/company/job/:id" element={<JobSignlePage />} />
					<Route path="/company/profile" element={<CompanyProfile />} />
					<Route path="/company/all-applicant" element={<AllApplicant />} />
					<Route path="/company/dashboard" element={<UserDasBoardPage />} />
				</Route>
			</Routes>
		</div>
	);
};

export default App;
