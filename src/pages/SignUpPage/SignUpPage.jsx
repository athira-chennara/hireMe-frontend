import { useState } from "react";

// external modules
import { Button, Input, Menu } from "antd";
import { useNavigate } from "react-router-dom";
import { Content, Header } from "antd/es/layout/layout";

// internal imports
import "./SignUpPage.css";
import NavBar from "../../components/navBar/NavBar";
import { useLogin } from "../../context/AuthContext";
import { authConfig } from "../../../axiosConfig";

const SignUpPage = () => {
	const { login } = useLogin();
	const navigate = useNavigate();

	const [isLoading, setLoading] = useState(false);
	const [currentTab, setCurrentTab] = useState("user");

	const [userFormData, setUserFormData] = useState({
		firstName: "",
		lastName: "",
		email: "",
		password: "",
		reEnterPassword: "",
	});
	const [companyFormData, setCompanyFormData] = useState({
		name: "",
		email: "",
		password: "",
		reEnterPassword: "",
	});

	const isFrmLoading =
		currentTab == "user"
			? userFormData.email.length > 0 &&
				userFormData.firstName.length > 0 &&
				userFormData.password.length > 0 &&
				userFormData.reEnterPassword.length > 0 &&
				userFormData.password === userFormData.reEnterPassword
			: currentTab == "company";
	companyFormData.email.length > 0 &&
		companyFormData.name.length > 0 &&
		companyFormData.password.length > 0 &&
		companyFormData.reEnterPassword.length > 0 &&
		companyFormData.password === companyFormData.reEnterPassword;

	// input onchange function
	const onChange = (e) => {
		if (currentTab == "user") {
			setUserFormData({
				...userFormData,
				[e.target.name]: e.target.value,
			});
		}
		if (currentTab == "company") {
			setCompanyFormData({
				...companyFormData,
				[e.target.name]: e.target.value,
			});
		}
	};

	// signUp function
	const onSigUp = () => {
		// setLoading(true);
		if (currentTab == "user") {
			authConfig
				.post("user/signUp", userFormData)
				.then((response) => {
					const { data, status } = response;
					console.log(data);
					setLoading(false);
					if (status == 201) {
						navigate("/login");
					}
				})
				.catch((error) => {
					console.log(error.message);
					setLoading(false);
				});
		} else if (currentTab == "company") {
			authConfig
				.post("company/signUp", {
					...companyFormData,
					companyName: companyFormData.name,
				})
				.then((response) => {
					const { data, status } = response;
					setLoading(false);
					if (status == 201) {
						navigate("/login");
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
								<label>First Name</label>
								<Input
									type="text"
									onChange={onChange}
									placeholder="Enter First Name"
									name="firstName"
								/>
							</div>
							<div className="login-input-container">
								<label>Last Name</label>
								<Input
									onChange={onChange}
									placeholder="Enter Last Name"
									name="lastName"
								/>
							</div>
							<div className="login-input-container">
								<label>Email</label>
								<Input
									type="email"
									onChange={onChange}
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
							<div className="login-input-container">
								<label>Re-Enter Password</label>
								<Input.Password
									onChange={onChange}
									placeholder="Enter Password"
									name="reEnterPassword"
								/>
							</div>
						</div>
					) : (
						<div className="form-input-container">
							<div className="login-input-container">
								<label>Company Name</label>
								<Input
									type="text"
									onChange={onChange}
									placeholder="Enter Company Name"
									name="name"
								/>
							</div>
							<div className="login-input-container">
								<label>Email</label>
								<Input
									type="email"
									onChange={onChange}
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
							<div className="login-input-container">
								<label>Re-Enter Password</label>
								<Input.Password
									onChange={onChange}
									placeholder="Enter Password"
									name="reEnterPassword"
								/>
							</div>
						</div>
					)}

					<Button
						disabled={isLoading}
						onClick={onSigUp}
						variant="solid"
						className="login-main-btn"
					>
						{isLoading ? <LoadingOutlined /> : `SignUp`}
					</Button>
				</div>
			</Content>
		</>
	);
};

export default SignUpPage;
