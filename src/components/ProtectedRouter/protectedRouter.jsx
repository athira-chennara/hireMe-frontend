import { Navigate, Outlet } from "react-router-dom";
import { useLogin } from "../../context/AuthContext";

const ProtectedRouter = () => {
	const { token } = useLogin();

	return token ? <Outlet /> : <Navigate to={"Login"} />;
};

export default ProtectedRouter;
