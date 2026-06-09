import { useEffect, useState } from "react";

import { Menu } from "antd";
import { Ellipsis } from "lucide-react";

import "./user.css";
import { userConfig } from "../../../axiosConfig";
import { useLogin } from "../../context/AuthContext";
import moment from "moment";

const MyApplications = () => {
	const { user } = useLogin();
	const applicantionTabItems = [
		{
			label: "All",
			key: "all",
		},
		{
			label: "In Review",
			key: "in-review",
		},
		{
			label: "Shortlisted",
			key: "shortlisted",
		},
		{
			label: "Rejected",
			key: "rejected",
		},
	];
	const [applicationHistory, setApplicationHistory] = useState([]);

	const [currentTab, setCurrentTab] = useState("all");

	const [listItems, setListItems] = useState(applicationHistory);

	const onTabChange = (e) => {
		setCurrentTab(e.key);
		if (e.key == "all") {
			setListItems(applicationHistory);
		}
		if (e.key == "in-review") {
			setListItems(
				applicationHistory?.filter((data) => data.status == "In Review"),
			);
		}
		if (e.key == "shortlisted") {
			setListItems(
				applicationHistory?.filter((data) => data.status == "Shortlisted"),
			);
		}
		if (e.key == "rejected") {
			setListItems(
				applicationHistory?.filter((data) => data.status == "Rejected"),
			);
		}
	};

	const applicationHistoryHAndler = async () => {
		await userConfig
			.get(`/all-applications/${user[0]._id}`)
			.then((response) => {
				const { data, status } = response;

				if (status == 200) {
					setApplicationHistory(data);
					setListItems(data);
				}
			})
			.catch((err) => {
				console.log("err -> ", err);
			});
	};

	useEffect(() => {
		applicationHistoryHAndler();
	}, []);

	return (
		<div className="main-content-container">
			{/* <Menu
				className="application-tabs"
				onClick={onTabChange}
				selectedKeys={[currentTab]}
				mode="horizontal"
				items={applicantionTabItems}
			/> */}
			<div className="history-list application-content">
				{listItems?.map((application, index) => {
					return (
						<div
							className="list-container"
							style={{
								backgroundColor: index % 2 == 0 ? "#f8f8fd" : "wwhite",
							}}
							key={application?._id}
						>
							<div className="cmpny-detail-container">
								<div className="cmpny-logo-img"></div>
								<div className="cmpny-detail">
									<p className="cmpny-title-text">
										{application?.job?.jobTitle}
									</p>
									<div className="cmpny-sub-container">
										<p className="cmpny-sub-text">
											{application?.job?.company?.companyName}
										</p>
										<div className="dot"></div>
										<p className="cmpny-sub-text">
											{application?.job?.employmentType}
										</p>
									</div>
								</div>
							</div>
							<div className="date-applied-container">
								<p className="date-applied-title-text">Date Applied</p>
								<p className="date-applied-text">
									{moment(application.createdAt).format("DD-MM-YYYY")}
								</p>
							</div>
							<p
								className={`status-container ${application.status == "In Review" ? "in-review" : application.status == "Shortlisted" ? "short-listed" : application.status == "Rejected" && "declined"}`}
							>
								{application.status}
							</p>
							<Ellipsis size={24} stroke="#25324B" />
						</div>
					);
				})}
			</div>
		</div>
	);
};

export default MyApplications;
