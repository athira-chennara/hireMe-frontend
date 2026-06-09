import { useState } from "react";

// external modules
import axios from "axios";
import { Button, Input, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import { LoadingOutlined } from "@ant-design/icons";
import { Content, Header } from "antd/es/layout/layout";

// internal imports
import "./LoginPage.css";
import { authConfig } from "../../../axiosConfig";
import NavBar from "../../components/navBar/NavBar";
import { useLogin } from "../../context/AuthContext";

const LoginPage = () => {
	const { login } = useLogin();
	const navigate = useNavigate();

	const [isLoading, setLoading] = useState(false);
	const [currentTab, setCurrentTab] = useState("user");

	const [userFormData, setUserFormData] = useState({
		email: "",
		password: "",
	});
	const [companyFormData, setCompanyFormData] = useState({
		name: "",
		email: "",
		password: "",
		reEnterPassword: "",
	});

	// input onchange function
	const onChange = (e) => {
		setUserFormData({
			...userFormData,
			[e.target.name]: e.target.value,
		});
	};

	// login function
	const onLogin = () => {
		setLoading(true);
		if (currentTab == "user") {
			authConfig
				.post("user/login", userFormData)
				.then((response) => {
					const { data, status } = response;
					setLoading(false);
					if (status == 200) {
						navigate("/user/dashboard");
						return login(data.user, data.token);
					}
				})
				.catch((error) => {
					console.log(error.message);
					setLoading(false);
				});
		} else if (currentTab == "company") {
			authConfig
				.post("company/login", userFormData)
				.then((response) => {
					const { data, status } = response;
					setLoading(false);
					if (status == 200) {
						navigate("/user/dashboard");
						return login(data.company, data.token);
					}
				})
				.catch((error) => {
					console.log(error.message);
					setLoading(false);
				});
		}
	};

	return (
		<>
			<Header className="header">
				<NavBar />
			</Header>
			<Content className="login-content">
				<div className="login-form-container">
					<div className="tab-container">
						<p
							onClick={() => {
								setCurrentTab("user");
							}}
							className={`tab-title-text ${currentTab == "user" && "tab-active"}`}
						>
							Job Seeker
						</p>
						<p
							onClick={() => {
								setCurrentTab("company");
							}}
							className={`tab-title-text ${currentTab == "company" && "tab-active"}`}
						>
							Company
						</p>
					</div>
					{currentTab == "user" ? (
						<div className="form-input-container">
							<div className="login-input-container">
								<label>Email</label>
								<Input
									onChange={onChange}
									type="email"
									placeholder="Enter email"
									name="email"
								/>
							</div>
							<div className="login-input-container">
								<label>Password</label>
								<Input.Password
									onChange={onChange}
									placeholder="Enter Password"
									name="password"
								/>
							</div>
						</div>
					) : (
						<div className="form-input-container">
							<div className="login-input-container">
								<label>Email</label>
								<Input
									onChange={onChange}
									type="email"
									placeholder="Enter email"
									name="email"
								/>
							</div>
							<div className="login-input-container">
								<label>Password</label>
								<Input.Password
									onChange={onChange}
									placeholder="Enter Password"
									name="password"
								/>
							</div>
						</div>
					)}

					<Button
						disabled={isLoading}
						onClick={onLogin}
						variant="solid"
						className="login-main-btn"
					>
						{isLoading ? <LoadingOutlined /> : `Login`}
					</Button>
				</div>
			</Content>
		</>
	);
};

export default LoginPage;
