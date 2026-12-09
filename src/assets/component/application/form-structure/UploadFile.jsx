import InputErrorMessage from "./InputErrorMessage";

const UploadFile = ({ handleChange, fileUpload, setFileUpload, error }) => {
  const handleFileChange = (event) => {
    handleChange(event);
    setFileUpload(true);
  };

  return (
    <div className="form-field full">
      <label htmlFor="therapistLetter">
        Please submit your letter from your therapist
        <span className="required">*</span>
      </label>
      <input
        id="therapistLetter"
        name="therapistLetter"
        type="file"
        onChange={handleFileChange}
      />
      {fileUpload && <p>Letter has been uploaded</p>}
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default UploadFile;

