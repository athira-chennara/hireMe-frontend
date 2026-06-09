import { useState } from "react";
import { Button, Card, Divider, Menu } from "antd";
import { Content, Footer, Header } from "antd/es/layout/layout";

import "./LandingPage.css";
import NavBar from "../../components/navBar/NavBar";

const LandingPage = () => {
	const jobs = [
		{
			title: "Email Marketing",
			description: "Revolut is looking for Email Marketing to help team ma ...",
		},
		{
			title: "Brand Designer",
			description:
				"Dropbox is looking for Brand Designer to help the team t ...",
		},
		{
			title: "Email Marketing",
			description:
				"Pitch is looking for Customer Manager to join marketing t ...",
		},
		{
			title: "Visual Designer",
			description:
				"Blinkist is looking for Visual Designer to help team desi ...",
		},
		{
			title: "Product Designer",
			description: "ClassPass is looking for Product Designer to help us...",
		},
		{
			title: "Lead Designer",
			description: "Canva is looking for Lead Engineer to help develop n ...",
		},
		{
			title: "Brand Strategist",
			description:
				"GoDaddy is looking for Brand Strategist to join the team...",
		},
		{
			title: "Data Analyst",
			description: "Twitter is looking for Data Analyst to help team desi ...",
		},
	];

	return (
		<div className="main">
			<Header className="header">
				<NavBar />
			</Header>
			<Content>
				<div className="spotlight-container">
					<h1 className="spotlight-text">
						Discover more than <span>5000+ Jobs</span>
					</h1>
					<p className="spotlight-p-text">
						Great platform for the job seeker that searching for new career
						heights and passionate about startups.
					</p>
				</div>
				<div className="featured-job-container">
					<div className="featured-head">
						<p className="featured-head-text">
							Featured <span>jobs</span>
						</p>
						<p className="show-all-btn">Show all jobs</p>
					</div>
					<div className="featured-cards">
						{jobs?.map((job, index) => {
							return (
								<Card key={index} className="job-card">
									<h1 className="card-h1">{job.title}</h1>
									<p className="card-detail-text">{job.description}</p>
								</Card>
							);
						})}
					</div>
				</div>
			</Content>
			<Footer className="footer">
				<p className="footer-text">2026 @ HireMe. All rights reserved.</p>
			</Footer>
		</div>
	);
};

export default LandingPage;
