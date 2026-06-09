// react imports
import { useEffect, useState } from "react";

// external modules
import { Menu, Table } from "antd";
import { Ellipsis } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

// internal imports
import "./company.css";
import { apiConfig, companyConfig } from "../../../axiosConfig";

const AllApplicant = () => {
	const navigate = useNavigate();

	const [applicationHistory, setApplicationHistory] = useState([]);
	const tableHeader = [
		{
			title: "Roles",
			dataIndex: "jobTitle",
			key: "jobTitle",
		},
		{
			title: "Status",
			dataIndex: "status",
			key: "status",
			render: (data) => <p className="job-status-text ">{data}</p>,
		},
		{
			title: "Date Posted",
			dataIndex: "createdAt",
			key: "createdAt",
		},
		{
			title: "Due Date",
			dataIndex: "dueDate",
			key: "dueDate",
		},
		{
			title: "Job Type",
			dataIndex: "employmentType",
			key: "employmentType",
		},
		{
			title: "Applicants",
			dataIndex: "applications",
			key: "applications",
		},
		{
			title: "Needs",
			dataIndex: "jobOpenings",
			key: "jobOpenings",
		},
		{
			title: "",
			dataIndex: "",
			render: (value) => (
				<NavLink
					className="more"
					onClick={() => {
						navigate(`/company/job/${record._id}`);
					}}
				>
					<Ellipsis size={16} />
				</NavLink>
			),
		},
	];

	const jobDetails = async () => {
		await apiConfig
			.get("/job/applications")
			.then((response) => {
				const { status, data } = response;
				if (status == 200) {
					// setApplicationHistory(data);
					console.log(data);
				}
			})
			.catch((err) => {
				console.log(err);
			});
	};

	useEffect(() => {
		jobDetails();
	}, []);

	return (
		<div className="job-content">
			<Table
				className="table"
				dataSource={applicationHistory}
				columns={tableHeader}
				rowKey="_id"
			/>
		</div>
	);
};

export default AllApplicant;
