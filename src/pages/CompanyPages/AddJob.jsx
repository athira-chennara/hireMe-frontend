import { useState } from "react";

import {
	Input,
	Radio,
	Steps,
	Slider,
	Button,
	Divider,
	Checkbox,
	DatePicker,
} from "antd";
import { BriefcaseBusiness, ClipboardList, Gift } from "lucide-react";

import "./company.css";
import TextArea from "antd/es/input/TextArea";
import { companyConfig } from "../../../axiosConfig";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import dayjs from "dayjs";
import { useLogin } from "../../context/AuthContext";

const AddJob = () => {
	const navigate = useNavigate();
	const { user } = useLogin();

	const [current, setCurrent] = useState(0);
	const [isLoading, setLoading] = useState(false);

	const onChange = (value) => {
		console.log("onChange:", value);
		setCurrent(value);
	};

	const items = [
		{
			title: (
				<div>
					<p className="step-count">Step 1/3</p>
					<h3 className="step-title">Job Information</h3>
				</div>
			),
			icon: <BriefcaseBusiness size={18} />,
		},
		{
			title: (
				<div>
					<p className="step-count">Step 2/3</p>
					<h3 className="step-title">Job Description</h3>
				</div>
			),
			icon: <ClipboardList size={18} />,
		},
		{
			title: (
				<div>
					<p className="step-count">Step 3/3</p>
					<h3 className="step-title">Confirm</h3>
				</div>
			),
			icon: <Gift size={18} />,
		},
	];
	const employmentTypes = [
		"Full-Time",
		"Part-Time",
		"Remote",
		"Internship",
		"Contract",
	];
	const [range, setRange] = useState([5000, 22000]);

	const [jobInfo, setJobInfo] = useState({
		jobTitle: "",
		employmentType: "",
		salaryRange: {
			min: 5000,
			max: 22000,
		},
		requiredSkills: "",
	});
	const [jobDescriptionDetails, setJobDescription] = useState({
		jobDescription: "",
		responsibilities: "",
		niceToHave: "",
	});
	const [dueDate, setDueDate] = useState("");

	// jobInfo form validation
	const jobInfoValidation =
		jobInfo.jobTitle.trim() !== "" &&
		jobInfo.employmentType.length > 0 &&
		jobInfo.salaryRange.min > 0 &&
		jobInfo.salaryRange.max > 0 &&
		jobInfo.requiredSkills.trim() !== "";

	// jobDescriptionDetails form validation
	const jobDescriptionDetailsValidation =
		jobDescriptionDetails.jobDescription.trim() !== "" &&
		jobDescriptionDetails.responsibilities.trim() !== "" &&
		jobDescriptionDetails.niceToHave.trim() !== "";

	// next button function
	const onNext = () => {
		if (current != 2) {
			setCurrent(current + 1);
		}
	};

	// job adding function
	const onJobAdd = async () => {
		setLoading(true);

		const formData = {
			...jobInfo,
			...jobDescriptionDetails,
			dueDate: dueDate,
			company: user[0]?._id,
		};

		await companyConfig
			.post("/add-job", formData)
			.then((response) => {
				const { data, status } = response;
				setLoading(false);
				if (status == 200) {
					console.log(response.data);
					navigate("/company/all-jobs");
				}
			})
			.catch((err) => {
				setLoading(false);
				console.log("err -> ", err);
			});
	};
	const onDateChange = (_, dateString) => {
		setDueDate(dateString);
	};

	return (
		<div className="add-job-main-container ">
			<div className="job-adding-step-container">
				<Steps current={current} onChange={onChange} items={items} />
			</div>
			{current == 0 && (
				<div className="job-info-form-main-container">
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Job Title</h3>
							<p>Job titles must be describe one position</p>
						</div>
						<div className="job-input-right">
							<input
								onChange={(e) => {
									setJobInfo({
										...jobInfo,
										jobTitle: e.target.value,
									});
								}}
								value={jobInfo.jobTitle}
								type="text"
								placeholder="e.g. Software Engineer"
							/>
							<span>At least 80 characters</span>
						</div>
					</div>
					<Divider />
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Type of Employment</h3>
							<p>You can select multiple type of employment</p>
						</div>
						<Radio.Group
							className="employment-wrapper"
							options={employmentTypes}
							value={jobInfo.employmentType}
							onChange={(e) => {
								setJobInfo({
									...jobInfo,
									employmentType: e.target.value,
								});
							}}
						/>
					</div>
					<Divider />
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Salary</h3>
							<p>
								Please specify the estimated salary range for the role. *You can
								leave this blank
							</p>
						</div>
						<div className="salary-wrapper">
							<div className="salary-inputs">
								<div className="salary-box">
									<span>$</span>
									<p>{range[0]}</p>
								</div>
								<p>to</p>
								<div className="salary-box">
									<span>$</span>
									<p>{range[1]}</p>
								</div>
							</div>
							<Slider
								className="slider"
								range
								min={0}
								max={50000}
								defaultValue={range}
								onChange={(value) => {
									setJobInfo({
										...jobInfo,
										salaryRange: {
											min: value[0],
											max: value[1],
										},
									});
									setRange([value[0], value[1]]);
								}}
							/>
						</div>
					</div>
					<Divider />
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Required Skills</h3>
							<p>Add required skills for the job</p>
						</div>
						<div className="job-input-right">
							<input
								onChange={(e) => {
									setJobInfo({ ...jobInfo, requiredSkills: e.target.value });
								}}
								value={jobInfo.requiredSkills}
								type="text"
								placeholder="e.g. React"
							/>
							<span>Seperate skill with " , "</span>
						</div>
					</div>
					<Divider />
				</div>
			)}
			{current == 1 && (
				<div className="job-info-form-main-container">
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Job Descriptions</h3>
							<p>Job descriptions must be describe one position</p>
						</div>
						<div className="job-input-right">
							<TextArea
								placeholder="Write job description..."
								rows={6}
								maxLength={500}
								value={jobDescriptionDetails.jobDescription}
								onChange={(e) =>
									setJobDescription({
										...jobDescriptionDetails,
										jobDescription: e.target.value,
									})
								}
							/>
							<p>
								<span>Maximum 500 characters</span>{" "}
								<span>{jobDescriptionDetails.jobDescription.length}/500</span>
							</p>
						</div>
					</div>
					<Divider />
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Responsibilities</h3>
							<p>Outline the core responsibilities of the position</p>
						</div>
						<div className="job-input-right">
							<TextArea
								placeholder="Enter job responsibilities..."
								rows={6}
								maxLength={500}
								value={jobDescriptionDetails.responsibilities}
								onChange={(e) =>
									setJobDescription({
										...jobDescriptionDetails,
										responsibilities: e.target.value,
									})
								}
							/>
							<p>
								<span>Maximum 500 characters</span>{" "}
								<span>{jobDescriptionDetails.responsibilities.length}/500</span>
							</p>
						</div>
					</div>
					<Divider />
					<div className="job-input-wrapper">
						<div className="job-input-left">
							<h3>Nice-To-Haves</h3>
							<p>
								Add nice-to-have skills and qualifications for the role to
								encourage a more diverse set of candidates to apply
							</p>
						</div>
						<div className="job-input-right">
							<TextArea
								placeholder="Enter nice-to-haves..."
								rows={6}
								maxLength={500}
								value={jobDescriptionDetails.niceToHave}
								onChange={(e) =>
									setJobDescription({
										...jobDescriptionDetails,
										niceToHave: e.target.value,
									})
								}
							/>
							<p>
								<span>Maximum 500 characters</span>{" "}
								<span>{jobDescriptionDetails.niceToHave.length}/500</span>
							</p>
						</div>
					</div>
				</div>
			)}
			{current == 2 && (
				<div className="job-info-form-main-container">
					<div className="date-container">
						<p>choose the closing date</p>
						<DatePicker
							disabledDate={(current) => current < dayjs().startOf("day")}
							onChange={onDateChange}
							className="date-picker"
						/>
					</div>
					<Divider />
					<div className="job-input-wrapper final-container">
						<h3>Submit Form</h3>
						<p className="submit-text">
							All the details are verifed and ready to submit. You can't edit
							after submit.
						</p>
					</div>
				</div>
			)}
			<div className="buttons-container">
				{current > 0 && (
					<Button
						onClick={() => {
							setCurrent(current - 1);
						}}
						className="next-btn"
					>
						Previous
					</Button>
				)}
				{(current == 0 && jobInfoValidation) ||
				(current == 1 && jobDescriptionDetailsValidation) ? (
					<Button onClick={onNext} className="next-btn">
						Next
					</Button>
				) : null}
				{current == 2 && dueDate !== "" && (
					<Button loading={isLoading} onClick={onJobAdd} className="next-btn">
						Submit
					</Button>
				)}
			</div>
		</div>
	);
};

export default AddJob;
