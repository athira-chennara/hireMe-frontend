import axios from "axios";

export const apiConfig = axios.create({
	baseURL: "http://localhost:3000/api/",
});
export const authConfig = axios.create({
	baseURL: "http://localhost:3000/api/auth/",
});
export const companyConfig = axios.create({
	baseURL: "http://localhost:3000/api/company",
});
export const userConfig = axios.create({
	baseURL: "http://localhost:3000/api/user",
});
