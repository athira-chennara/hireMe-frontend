import { useState } from "react";
import { Button, Divider, Menu } from "antd";

import "./NavBar.css";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
	const navigate = useNavigate();

	const menuItems = [
		{
			label: "Find Jobs",
			key: "jobs",
		},
		{
			label: "Browse Companies",
			key: "companies",
		},
	];

	const [current, setCurrent] = useState("");

	return (
		<div className="navigation-container">
			<div className="logo-container">
				<h1
					onClick={() => {
						setCurrent("");
						navigate("/");
					}}
					className="logo-text"
				>
					Hire<span>Me</span>
				</h1>
				{/* <Menu
					style={{ borderBottomWidth: 0, background: "transparent" }}
					onClick={(e) => {
						setCurrent(e.key);
					}}
					items={menuItems}
					selectedKeys={[current]}
					mode="horizontal"
					className="menu-item-text"
				/> */}
			</div>
			<div className="menu-item-container">
				<Button
					onClick={() => {
						navigate("/login");
					}}
					className="login-btn"
					type="text"
				>
					Login
				</Button>
				<Divider className="divider" orientation="vertical" />
				<Button
					onClick={() => {
						navigate("/signUp");
					}}
					className="login-btn login-btn-active"
					type="primary"
				>
					Sign Up
				</Button>
			</div>
		</div>
	);
};

export default NavBar;
