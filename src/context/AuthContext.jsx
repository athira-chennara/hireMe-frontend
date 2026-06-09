import { createContext, useContext, useState } from "react";

const LoginContext = createContext();

export const AuthProvider = (props) => {
	const [user, setUser] = useState(
		useState(JSON.parse(localStorage.getItem("user")) || null),
	);
	const [token, setToken] = useState(localStorage.getItem("token") || null);

	const login = (user, token) => {
		setUser(user);
		setToken(token);
		localStorage.setItem("token", token);
		localStorage.setItem("user", JSON.stringify(user));
	};

	const logout = () => {
		setUser(null);
		setToken(null);
		localStorage.removeItem("token");
		localStorage.removeItem("user");
	};

	return (
		<LoginContext.Provider value={{ user, token, login, logout }}>
			{props.children}
		</LoginContext.Provider>
	);
};

export const useLogin = () => useContext(LoginContext);
