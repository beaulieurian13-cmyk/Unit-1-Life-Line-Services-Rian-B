import InputErrorMessage from "../InputErrorMessage";

// One complete field: label + input + error message, wrapped in a div
// so the whole field can sit in one column of the form grid.
const Input = ({ id, label, type, value, min, required, handleChange, error }) => {
  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      <input
        id={id}
        type={type || "text"}
        required={required}
        value={value}
        min={min}
        onChange={handleChange}
      />
      <InputErrorMessage hasError={!!error} msg={error} />
    </div>
  );
};

export default Input;
