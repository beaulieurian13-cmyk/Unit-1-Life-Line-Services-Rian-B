// The orange card around each part of the form.
// Everything inside goes into a 2-column grid (.form-grid).
const FormSection = ({ classes = "", title, children }) => {
  return (
    <fieldset className={`form-section ${classes}`}>
      {title && <h3>{title}</h3>}
      <div className="form-grid">{children}</div>
    </fieldset>
  );
};

export default FormSection;
