import { useEffect, useState } from "react";

import moment from "moment";
import { useNavigate } from "react-router-dom";
import { Button, Divider, Input, Modal, Select } from "antd";

import "./user.css";
import { companyConfig, userConfig } from "../../../axiosConfig";
import TextArea from "antd/es/input/TextArea";
import { useLogin } from "../../context/AuthContext";

const FindJobs = () => {
	const sortOptions = [
		{
			value: "Most Relevant",
			label: "Most Relevant",
		},
		{
			value: "Newest First",
			label: "Newest First",
		},
		{
			value: "Oldest First",
			label: "Oldest First",
		},
		{
			value: "Most Applied",
			label: "Most Applie",
		},
		{
			value: "Least Applied",
			label: "Least Applied",
		},
		{
			value: "Company Name (A-Z)",
			label: "Company Name (A-Z)",
		},
		{
			value: "Company Name (Z-A)",
			label: "Company Name (Z-A)",
		},
	];
	const navigate = useNavigate();
	const { user } = useLogin();

	const [jobs, setJobs] = useState([]);

	const handleGetAllJobs = async () => {
		await companyConfig
			.get("/jobs")
			.then((response) => {
				const { status, data } = response;
				if (status == 200) {
					setJobs(data);
				}
			})
			.catch((err) => {
				console.log("err -> ", err);
			});
	};

	// modal datas
	const [open, setOpen] = useState(false);
	const [confirmLoading, setConfirmLoading] = useState(false);
	const [applayForm, setApplayForm] = useState({
		coverNote: "",
		job: "",
		applicant: "",
	});

	const showModal = () => {
		setOpen(true);
	};

	const handleOk = async () => {
		setConfirmLoading(true);

		await userConfig
			.post("/application", applayForm)
			.then((response) => {
				const { status, data } = response;
				console.log("data -> ", data);
				console.log("response -> ", response);

				setOpen(false);
				setConfirmLoading(false);
			})
			.catch((Err) => {
				setOpen(false);
				setConfirmLoading(false);
				console.log("Err -> ", Err);
			});

		// setTimeout(() => {
		// setOpen(false);
		// setConfirmLoading(false);
		// }, 2000);
	};

	const handleCancel = () => {
		setOpen(false);
	};

	useEffect(() => {
		handleGetAllJobs();
	}, []);

	return (
		<div className="job-main-content-container">
			<div className="search-filter-main-container">
				<div className="job-search-input">
					<p className="sort-text">Sort By:</p>
					<Select
						defaultValue="Most Relevant"
						className="job-filter-select"
						// onChange={handleChange}
						options={sortOptions}
					/>
				</div>
				<div className="job-search-input">
					<Input.Search placeholder="Job title or keyword" />
				</div>
			</div>
			<Divider style={{ margin: 0 }} />
			<div
				className={`find-job-container ${jobs.length == 0 && "no-data-background"}`}
			>
				{jobs.length == 0 ? (
					<img
						src="/no-data.avif"
						className="no-data-image"
						alt="no data image"
					/>
				) : (
					jobs?.map((data) => {
						return (
							<div key={data._id} className="find-job-card">
								<div
									className="job-card-left"
									onClick={() => {
										console.log(data);
										navigate(`/user/job/${data._id}`);
									}}
								>
									<div className="job-card-cmpny-image"></div>
									<div className="job-card-left-details">
										<p className="job-card-head-text">{data.jobTitle}</p>
										<p className="job-card-place-text">
											{data?.company?.companyName} - {data.employmentType}
										</p>
										<p className="job-card-place-text">
											Required Skills : {data.requiredSkills}
										</p>
										<p className="job-card-place-text">
											{moment(data.createdAt).startOf("hour").fromNow()}
										</p>
									</div>
								</div>
								<Button
									onClick={() => {
										showModal();
										setApplayForm({
											...applayForm,
											job: data._id,
											applicant: user[0]._id,
										});
									}}
									className="job-card-applay-btn"
								>
									Applay
								</Button>
							</div>
						);
					})
				)}
			</div>

			<Modal
				title="Add cover note"
				open={open}
				onOk={handleOk}
				confirmLoading={confirmLoading}
				onCancel={handleCancel}
				okText="Submit"
				cancelText="Close"
				okButtonProps={{
					style: {
						background: "#4f46e5",
					},
				}}
			>
				<TextArea
					rows={6}
					maxLength={1000}
					className="modal-input"
					placeholder="Add your cover note"
					onChange={(e) => {
						setApplayForm({
							...applayForm,
							coverNote: e.target.value,
						});
					}}
				/>
				<span>{applayForm.coverNote.length}/1000</span>
			</Modal>
		</div>
	);
};

export default FindJobs;
