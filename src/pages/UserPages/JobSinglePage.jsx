import { useEffect, useState } from "react";

import moment from "moment";
import { Button, Divider, Modal } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";

import "./user.css";
import { companyConfig, userConfig } from "../../../axiosConfig";
import TextArea from "antd/es/input/TextArea";
import { useLogin } from "../../context/AuthContext";

const JobSinglePage = () => {
	const { id } = useParams();
	const { user } = useLogin();
	const navigate = useNavigate();

	const [job, setJob] = useState({});

	const handleGetJobDetails = async () => {
		await companyConfig
			.get(`/job/${id}`)
			.then((response) => {
				const { status, data } = response;
				if (status == 200) {
					setJob(data);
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
				if (status == 200) {
					alert("Success");
				} else alert(data.message);
				setOpen(false);
				setConfirmLoading(false);
			})
			.catch((Err) => {
				setOpen(false);
				setConfirmLoading(false);
				console.log("Err -> ", Err);
			});
	};

	const handleCancel = () => {
		setOpen(false);
	};

	useEffect(() => {
		handleGetJobDetails();
	}, []);

	return (
		job && (
			<div className="main-content-container">
				<div className="header-container">
					<div className="left-header">
						<ArrowLeft
							size={26}
							style={{ cursor: "pointer" }}
							onClick={() => {
								navigate(-1);
							}}
						/>
						<h1>Job Description</h1>
					</div>

					<Button
						onClick={() => {
							showModal();
							setApplayForm({
								...applayForm,
								job: job._id,
								applicant: user[0]._id,
							});
						}}
						className="job-card-applay-btn"
					>
						Applay
					</Button>
				</div>
				<Divider style={{ margin: 0 }} />
				<div className="content">
					<div className="left-content">
						<div className="section">
							<h2>Description</h2>
							<p>{job?.jobDescription}</p>
						</div>
						<div className="section">
							<h2>Responsibilities</h2>
							<ul>
								{job?.responsibilities?.split(". ").map((item, index) => (
									<li key={index}>
										<CheckCircle size={18} className="check-icon" />
										<p>{item}</p>
									</li>
								))}
							</ul>
						</div>
						<div className="section">
							<h2>Nice-To-Haves</h2>
							<ul>
								{job?.niceToHave?.split(". ").map((item, index) => (
									<li key={index}>
										<CheckCircle size={18} className="check-icon" />
										<p>{item}</p>
									</li>
								))}
							</ul>
						</div>
					</div>
					<div className="sidebar">
						<div className="card">
							<h3>About this role</h3>
							<div className="info-row">
								<span>Apply Before</span>
								<strong>{job?.dueDate}</strong>
							</div>
							<div className="info-row">
								<span>Job Posted On</span>
								<strong>{moment(job?.createdAt).format("YYYY-MM-DD")}</strong>
							</div>
							<div className="info-row">
								<span>Job Type</span>
								<strong>{job?.employmentType}</strong>
							</div>
							<div className="info-row">
								<span>Salary</span>
								<strong>
									${job?.salaryRange?.min} - ${job?.salaryRange?.max}
								</strong>
							</div>
						</div>
						<Divider />
						<div className="card">
							<h3>Required Skills</h3>
							<div className="skills">
								{job?.requiredSkills?.split(",")?.map((data, index) => {
									return <span key={index}>{data}</span>;
								})}
							</div>
						</div>
					</div>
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
		)
	);
};

export default JobSinglePage;
