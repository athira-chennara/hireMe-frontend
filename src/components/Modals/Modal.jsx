import { Modal } from "antd";
import TextArea from "antd/es/input/TextArea";

const CustomModal = ({
	open,
	onOk,
	onCancel,
	placeholder,
	confirmLoading,

	modalData,
	updateForm,
	onInputChange,
}) => {
	return (
		<Modal
			className="modal-main-container"
			title={modalData?.title}
			open={open}
			onOk={onOk}
			confirmLoading={confirmLoading}
			onCancel={onCancel}
			okText="Submit"
			cancelText="Close"
			okButtonProps={{
				style: {
					background: "#4f46e5",
				},
			}}
		>
			{modalData?.inputs?.map((inputData, index) => {
				return (
					<div key={index}>
						<p className="modal-input-label">{inputData?.label}</p>
						<TextArea
							key={index}
							rows={
								modalData?.title == "Experience" ||
								modalData?.title == "Education"
									? 1
									: 6
							}
							name={inputData.name}
							maxLength={1000}
							className="modal-input"
							value={updateForm[inputData?.name]}
							placeholder={inputData.placeholder}
							onChange={onInputChange}
						/>
						{modalData?.title == "Skills" && (
							<p className="modal-input-label">Seperate skills with "," .</p>
						)}
					</div>
				);
			})}
		</Modal>
	);
};

export default CustomModal;
