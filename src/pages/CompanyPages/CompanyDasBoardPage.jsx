import { useState } from "react";

import { Progress } from "antd";
import { Ellipsis } from "lucide-react";

import "./company.css";
import UserSideBar from "../../components/SideBar/UserSideBar";

const CompanyDasBoardPage = () => {
	const [applicationHistory, setApplicationHistory] = useState([
		{
			jobTitle: "Social Media Assistant",
			companyName: "Nomad",
			place: "Paris, France",
			jobType: "Full-Time",
			dateApplied: "24 July 2021",
			status: "In Review",
		},
		{
			jobTitle: "Social Media Assistant",
			companyName: "Nomad",
			place: "Paris, France",
			jobType: "Full-Time",
			dateApplied: "24 July 2021",
			status: "Shortlisted",
		},
		{
			jobTitle: "Social Media Assistant",
			companyName: "Nomad",
			place: "Paris, France",
			jobType: "Full-Time",
			dateApplied: "24 July 2021",
			status: "Rejected",
		},
		{
			jobTitle: "Social Media Assistant",
			companyName: "Nomad",
			place: "Paris, France",
			jobType: "Full-Time",
			dateApplied: "24 July 2021",
			status: "Shortlisted",
		},
		{
			jobTitle: "Social Media Assistant",
			companyName: "Nomad",
			place: "Paris, France",
			jobType: "Full-Time",
			dateApplied: "24 July 2021",
			status: "In Review",
		},
	]);

	return (
		<div className="main-content-container">
			<div className="main-head-container">
				<h1 className="main-head-text">Dashboard</h1>
			</div>
			<div className="greating-container">
				<p className="greating-text">Good morning, Jake</p>
				<p className="sub-greating-text">
					Here is what’s happening with your job search applications from July
					19 - July 25.
				</p>
			</div>
			<div className="job-summary-container">
				<div className="job-detailed-container">
					<div className="job-detailed-card">
						<p className="job-card-number">35</p>
						<p className="job-card-title">Job Toatal Applaied</p>
					</div>
					<div className="job-detailed-card">
						<p className="job-card-number">18</p>
						<p className="job-card-title">Job Shortlisted</p>
					</div>
				</div>
				<div className="job-status-container">
					<p className="job-status-head-text">Jobs Applied Status</p>
					<div className="progress-container">
						<Progress
							type="circle"
							percent={75}
							strokeColor="#4640DE"
							railColor="#E9EBFD"
							strokeLinecap="butt"
							strokeWidth={10}
							showInfo={false}
							size={152}
						/>
						<div className="progress-details">
							<div className="progress-detail-container">
								<div className="bar-container"></div>
								<div>
									<p className="bar-detail-text">60%</p>
									<p className="bar-text">Applied</p>
								</div>
							</div>
							<div className="progress-detail-container">
								<div
									className="bar-container"
									style={{ backgroundColor: "#E9EBFD" }}
								></div>
								<div>
									<p className="bar-detail-text">60%</p>
									<p className="bar-text">Applied</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div className="application-history-container">
				<p className="recernt-application-title-text">
					Recent Applications History
				</p>
				<div className="history-list">
					{applicationHistory?.map((application, index) => {
						return (
							<div
								className="list-container"
								style={{
									backgroundColor: index % 2 == 0 ? "#f8f8fd" : "wwhite",
								}}
								key={index}
							>
								<div className="cmpny-detail-container">
									<div className="cmpny-logo-img"></div>
									<div className="cmpny-detail">
										<p className="cmpny-title-text">{application.jobTitle}</p>
										<div className="cmpny-sub-container">
											<p className="cmpny-sub-text">
												{application.companyName}
											</p>
											<div className="dot"></div>
											<p className="cmpny-sub-text">{application.place}</p>
											<div className="dot"></div>
											<p className="cmpny-sub-text">{application.jobType}</p>
										</div>
									</div>
								</div>
								<div className="date-applied-container">
									<p className="date-applied-title-text">Date Applied</p>
									<p className="date-applied-text">{application.dateApplied}</p>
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
		</div>
	);
};

export default CompanyDasBoardPage;
