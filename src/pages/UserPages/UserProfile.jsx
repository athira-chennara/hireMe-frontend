// react modules
import React, { useEffect, useRef, useState } from "react";

// external modules
import { Button, Form, Input, Modal } from "antd";
import TextArea from "antd/es/input/TextArea";
import {
	MapPin,
	Mail,
	Phone,
	Globe,
	Pencil,
	Plus,
	Trash,
	Check,
	UploadIcon,
	X,
} from "lucide-react";

// internal modules
import "./user.css";
import { apiConfig, authConfig } from "../../../axiosConfig";
import { useLogin } from "../../context/AuthContext";
import CustomModal from "../../components/Modals/Modal";

const UserProfile = () => {
	const { user } = useLogin();

	const [profile, setProfile] = useState({});

	const userProfile = async () => {
		await authConfig
			.get(`/user/${user[0]._id}`)
			.then((response) => {
				const { data, status } = response;
				if (status == 200) {
					setProfile(data);
				}
			})
			.catch((err) => {
				console.log("err -> ", err);
			});
	};

	// modal related states
	const [open, setOpen] = useState(false);
	const [inputs, setInputs] = useState([]);
	const [modalData, setModalData] = useState({
		title: "",
		inputs: [
			{
				name: "",
				label: "",
				placeholder: "",
			},
		],
	});
	const [isUpdated, setUpdated] = useState(false);
	const [updateForm, setUpdateForm] = useState({});
	const [isSkillEdit, setSkillEdit] = useState(false);
	const [isImageEdit, setImageEdit] = useState(false);
	const [modalAction, setModalAction] = useState("add");
	const [confirmLoading, setConfirmLoading] = useState(false);

	const onInputChange = (e) => {
		setUpdateForm({
			...updateForm,
			[e.target.name]: e.target.value,
		});
	};

	const showModal = () => {
		setOpen(true);
	};

	const handleCancel = () => {
		setUpdateForm({});
		setOpen(false);
	};

	const handleOk = async (dataUrl) => {
		let formData = {};
		if (modalData.title == "Skills") {
			formData = {
				skills: [...profile.skills, ...updateForm.skills?.split(",")],
			};
		} else if (modalData.title == "Experience") {
			formData = {
				experience: [...profile.experience, updateForm],
			};
		} else if (modalData.title == "Education") {
			formData = {
				education: [...profile.education, updateForm],
			};
		} else if (modalData.title == "Resume") {
			formData = {
				resume: dataUrl,
			};
		} else if (modalData.title == "profileImage") {
			formData = {
				profileImage: dataUrl,
			};
		} else {
			formData = updateForm;
		}

		setConfirmLoading(true);
		await authConfig
			.patch(`user/${user[0]._id}`, formData)
			.then((response) => {
				const { status, data } = response;
				setImageEdit(false);
				setUpdated(!isUpdated);
				setOpen(false);
				setConfirmLoading(false);
				setUpdateForm({});
			})
			.catch((Err) => {
				setOpen(false);
				setConfirmLoading(false);
				setUpdateForm({});
				console.log("Err -> ", Err);
			});
	};

	const handleEditOk = async () => {
		let formData = {};
		let path = "";

		if (modalData.title == "Experience") {
			path = `user/${user[0]._id}/experience/${updateForm._id}`;
			formData = updateForm;
		} else if (modalData.title == "Education") {
			path = `user/${user[0]._id}/education/${updateForm._id}`;
			formData = updateForm;
		}
		setConfirmLoading(true);
		await authConfig
			.patch(path, formData)
			.then((response) => {
				const { status, data } = response;
				setUpdated(!isUpdated);
				setOpen(false);
				setConfirmLoading(false);
				setUpdateForm({});
			})
			.catch((Err) => {
				setOpen(false);
				setConfirmLoading(false);
				setUpdateForm({});
				console.log("Err -> ", Err);
			});
	};

	const handleDeleteData = async (data, id) => {
		let formData = {};
		let path = "";

		if (data == "Experience") {
			path = `user/${user[0]._id}/experience/${id}`;
			formData = updateForm;
		} else if (data == "Education") {
			path = `user/${user[0]._id}/education/${id}`;
			formData = updateForm;
		} else if (data == "Skills") {
			path = `user/${user[0]._id}/skills/${id}`;
		}
		await authConfig
			.delete(path)
			.then((response) => {
				const { status, data } = response;
				console.log("data -> ", data);

				setUpdated(!isUpdated);
			})
			.catch((Err) => {
				setOpen(false);
				setConfirmLoading(false);
				setUpdateForm({});
				console.log("Err -> ", Err);
			});
	};

	const fileInputRef = useRef(null);

	const handleButtonClick = () => {
		fileInputRef.current.click();
	};

	const handleFileChange = async (e) => {
		const imageData = new FormData();
		imageData.append("image", e.target.files[0]);

		await apiConfig
			.post("/upload-image", imageData)
			.then((response) => {
				const { status, data } = response;

				if (status == 201) {
					handleOk(data?.ulr);
				}
			})
			.catch((Err) => {
				console.log("Err -> ", Err);
			});
	};

	// const resumeUpload = async (e) => {
	// 	const imageData = new FormData();
	// 	imageData.append("image", e.target.files[0]);

	// 	await apiConfig
	// 		.post("/upload-image", imageData)
	// 		.then((response) => {
	// 			const { status, data } = response;

	// 			if (status == 201) {
	// 				handleOk(data?.ulr);
	// 			}
	// 		})
	// 		.catch((Err) => {
	// 			console.log("Err -> ", Err);
	// 		});
	// };

	useEffect(() => {
		userProfile();
	}, [isUpdated]);

	return (
		<div className="profile-page">
			<div className="left-side">
				<div className="profile-card profile-card">
					<div className="cover-image"></div>
					<div className="profile-content">
						{profile?.profileImage ? (
							<img
								src={profile?.profileImage}
								alt="profile image"
								className="profile-image"
							/>
						) : (
							<div className="profile-image"></div>
						)}
						<div className="profile-info">
							<h2>
								{profile.firstName}
								{profile?.lastName}
							</h2>
							<p className="role">{profile?.designation}</p>
						</div>
						<input
							type="file"
							ref={fileInputRef}
							style={{ display: "none" }}
							accept="image/*"
							onClick={() => {
								setModalData({
									title: "profileImage",
								});
							}}
							onChange={handleFileChange}
						/>
						<Button onClick={handleButtonClick} className="edit-btn">
							Edit Profile
						</Button>
					</div>
				</div>
				<div className="profile-card section-card">
					<div className="section-header">
						<h3>About Me</h3>
						<div className="icon-btn">
							{profile.profileBio ? (
								<Pencil
									size={16}
									onClick={() => {
										setModalData({
											title: "About Me",
											inputs: [
												{
													name: "profileBio",
													placeholder: "Add about you",
												},
											],
										});
										setUpdateForm({ profileBio: profile?.profileBio });
										showModal();
									}}
								/>
							) : (
								<Plus
									onClick={() => {
										setModalData({
											title: "About Me",
											inputs: [
												{
													name: "profileBio",
													placeholder: "Add about you",
												},
											],
										});
										showModal();
									}}
									size={16}
								/>
							)}
						</div>
					</div>
					<p className="description">{profile?.profileBio}</p>
				</div>
				<div className="profile-card section-card">
					<div className="section-header">
						<h3>Experiences</h3>
						<div className="icon-btn">
							<Plus
								onClick={() => {
									setModalData({
										title: "Experience",
										inputs: [
											{
												name: "company",
												label: "Company",
												placeholder: "Company name",
											},
											{
												name: "role",
												label: "Role",
												placeholder: "Your role in this company",
											},
											{
												name: "years",
												label: "Years",
												placeholder: "Working period in years",
											},
										],
									});
									showModal();
								}}
								size={18}
							/>
						</div>
					</div>
					{profile.experience?.map((item, index) => (
						<div className="experience-item" key={index}>
							<div className="experience-top">
								<div>
									<h4>{item.role}</h4>
									<p className="span-p">
										{item.company} • {item.years} Years
									</p>
								</div>
								<div style={{ display: "flex", gap: "8px" }}>
									<div className="icon-btn">
										<Trash
											size={16}
											onClick={() => {
												handleDeleteData("Experience", item._id);
											}}
										/>
									</div>
									<div className="icon-btn">
										<Pencil
											size={16}
											onClick={() => {
												setModalAction("edit");
												setUpdateForm(item);
												setModalData({
													title: "Experience",
													inputs: [
														{
															name: "company",
															label: "Company",
															placeholder: "Company name",
														},
														{
															name: "role",
															label: "Role",
															placeholder: "Your role in this company",
														},
														{
															name: "years",
															label: "Years",
															placeholder: "Working period in years",
														},
													],
												});
												showModal();
											}}
										/>
									</div>
								</div>
							</div>
							<p className="exp-desc">{item.description}</p>
						</div>
					))}
				</div>
				<div className="profile-card section-card">
					<div className="section-header">
						<h3>Educations</h3>
						<div className="icon-btn">
							<Plus
								onClick={() => {
									setModalData({
										title: "Education",
										inputs: [
											{
												label: "Course",
												name: "course",
												placeholder: "Course name",
											},
											{
												label: "College",
												name: "college",
												placeholder: "College name",
											},
											{
												label: "Passout Year",
												name: "year",
												placeholder: "Passout Year",
											},
										],
									});
									showModal();
								}}
								size={18}
							/>
						</div>
					</div>
					{profile?.education?.map((item, index) => (
						<div className="experience-item" key={index}>
							<div className="experience-top">
								<div>
									<h4>{item.college}</h4>
									<p className="span-p">{item.course}</p>
									<p className="p-location">{item.year}</p>
								</div>
								<div style={{ display: "flex", gap: "8px" }}>
									<div className="icon-btn">
										<Trash
											size={16}
											onClick={() => {
												handleDeleteData("Education", item._id);
											}}
										/>
									</div>
									<div className="icon-btn">
										<Pencil
											size={16}
											onClick={() => {
												setModalAction("edit");
												setUpdateForm(item);
												setModalData({
													title: "Education",
													inputs: [
														{
															label: "Course",
															name: "course",
															placeholder: "Course name",
														},
														{
															label: "College",
															name: "college",
															placeholder: "College name",
														},
														{
															label: "Passout Year",
															name: "year",
															placeholder: "Passout Year",
														},
													],
												});
												showModal();
											}}
										/>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
				<div className="profile-card section-card">
					<div className="section-header">
						<h3>Skills</h3>
						<div className="skill-actions">
							<div className="icon-btn">
								<Plus
									onClick={() => {
										setModalData({
											title: "Skills",
											inputs: [
												{
													name: "skills",
													placeholder: "Add skills",
												},
											],
										});
										showModal();
									}}
									size={18}
								/>
							</div>
							{profile?.skills?.length != 0 && (
								<div className="icon-btn">
									{isSkillEdit ? (
										<Check
											onClick={() => {
												setSkillEdit(false);
											}}
											size={16}
										/>
									) : (
										<Pencil
											onClick={() => {
												setSkillEdit(true);
											}}
											size={16}
										/>
									)}
								</div>
							)}
						</div>
					</div>
					<div className="skills">
						{profile?.skills?.map((skill, index) => (
							<p className="p-skills" key={index}>
								{skill}
								{isSkillEdit && (
									<Trash
										size={16}
										onClick={() => {
											handleDeleteData("Skills", skill);
										}}
									/>
								)}
							</p>
						))}
					</div>
				</div>
			</div>
			<div className="right-side">
				<div className="profile-card sidebar-card">
					<div className="section-header" style={{ padding: "8px 0" }}>
						<h3>Resume</h3>
					</div>
					<div className="detail-item">
						{isImageEdit ? (
							<X
								size={18}
								onClick={() => {
									setImageEdit(false);
								}}
							/>
						) : profile?.resume ? (
							<Pencil
								onClick={() => {
									setImageEdit(true);
								}}
								size={18}
							/>
						) : (
							<UploadIcon size={18} />
						)}
						<div>
							{profile?.resume && !isImageEdit ? (
								<img
									src={profile?.resume}
									alt="profile image"
									className="profile-img"
								/>
							) : (
								<Input
									type={"file"}
									onClick={() => {
										setModalData({
											title: "Resume",
										});
									}}
									onChange={(e) => {
										handleFileChange(e);
									}}
								/>
							)}
						</div>
					</div>
				</div>
				<div className="profile-card sidebar-card">
					<div className="section-header" style={{ padding: "8px 0" }}>
						<h3>Additional Details</h3>
					</div>
					<div className="detail-item">
						<Mail size={18} />
						<div>
							<span>Email</span>
							<p>{profile?.email}</p>
						</div>
					</div>
					<div className="detail-item">
						<Phone size={18} />
						<div>
							<span>Phone</span>
							<p>{profile?.phone ? profile.phone : "Add phone"}</p>
						</div>
					</div>
				</div>
				<div className="profile-card sidebar-card">
					<div className="section-header">
						<h3>Social Links</h3>
					</div>
					<div className="detail-item">
						{/* <Instagram size={18} /> */}
						<div>
							<span>Instagram</span>
							<p>instagram.com/jakegyll</p>
						</div>
					</div>
					<div className="detail-item">
						{/* <Twitter size={18} /> */}
						<div>
							<span>Twitter</span>
							<p>twitter.com/jakegyll</p>
						</div>
					</div>
					<div className="detail-item">
						{/* <Globe size={18} /> */}
						<div>
							<span>Website</span>
							<p>www.jakegyll.com</p>
						</div>
					</div>
				</div>
			</div>

			<CustomModal
				open={open}
				onOk={
					modalAction == "add"
						? handleOk
						: modalAction == "edit" && handleEditOk
				}
				onCancel={handleCancel}
				placeholder={"Add Your Data"}
				confirmLoading={confirmLoading}
				onInputChange={onInputChange}
				modalData={modalData}
				updateForm={updateForm}
			/>
		</div>
	);
};

export default UserProfile;
