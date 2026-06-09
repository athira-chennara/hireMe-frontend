import {
	User,
	House,
	Users,
	Search,
	LogOut,
	Settings,
	FileText,
	Building2,
	NotepadText,
	MessageSquareText,
	CircleQuestionMark,
} from "lucide-react";
import { Divider } from "antd";
import { NavLink } from "react-router-dom";

import "./UserSideBar.css";
import { useLogin } from "../../context/AuthContext";

const UserSideBar = () => {
	const { logout, user } = useLogin();

	return (
		<div className="side-bar-container">
			<div>
				<h1 className="logo-text">
					Hire<span>Me</span>
				</h1>
				<ul>
					<li>
						<NavLink
							className="side-item"
							to={
								user[0]?.role == "user"
									? "/user/dashboard"
									: "/company/dashboard"
							}
						>
							<House stroke="#7C8493" size={16} />
							Dashboard
						</NavLink>
					</li>
					{user[0]?.role == "user" && (
						<li>
							<NavLink className="side-item" to="/user/my-applications">
								<FileText stroke="#7C8493" size={16} />
								My Applications
							</NavLink>
						</li>
					)}
					{user[0]?.role == "user" && (
						<li>
							<NavLink className="side-item" to="/user/find-jobs">
								<Search stroke="#7C8493" size={16} />
								Find Jobs
							</NavLink>
						</li>
					)}
					<li>
						<NavLink
							className="side-item"
							to={
								user[0]?.role == "user" ? "/user/profile" : "/company/profile"
							}
						>
							{user[0]?.role == "user" ? (
								<User stroke="#7C8493" size={16} />
							) : (
								<Building2 stroke="#7C8493" size={16} />
							)}
							{user[0]?.role == "user" ? "My Profile" : "Company Profile"}
						</NavLink>
					</li>
					{user[0]?.role != "user" && (
						<li>
							<NavLink className="side-item" to="/company/all-applicant">
								<Users stroke="#7C8493" size={16} />
								All Applicants
							</NavLink>
						</li>
					)}
					{user[0]?.role != "user" && (
						<li>
							<NavLink className="side-item" to="/company/all-jobs">
								<NotepadText stroke="#7C8493" size={16} />
								Job Listing
							</NavLink>
						</li>
					)}
					{user[0]?.role != "user" && (
						<li>
							<NavLink className="side-item" to="/company/add-job">
								<NotepadText stroke="#7C8493" size={16} />
								Add New Job
							</NavLink>
						</li>
					)}
				</ul>
			</div>
			<NavLink
				className="side-item"
				to="/"
				onClick={() => {
					logout();
				}}
			>
				<LogOut stroke="#7C8493" size={16} />
				Logout
			</NavLink>
		</div>
	);
};

export default UserSideBar;
