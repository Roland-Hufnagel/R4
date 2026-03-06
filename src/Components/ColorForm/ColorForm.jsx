import ColorInput from "../ColorInput/ColorInput";
import "./ColorForm.css";

export default function ColorForm({
  initialColor = {
    role: "primary main",
    hex: "#56d23f",
    contrastText: "#000000",
  },
  onSubmit,
  editMode,
}) {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    onSubmit(data);
    event.target.reset();
    event.target.role.focus();
  }
  return (
    <>
      <form className="color-form" onSubmit={handleSubmit}>
        <label htmlFor="role">Role: </label>
        <input
          required
          type="text"
          id="role"
          name="role"
          defaultValue={initialColor.role}
        />
        <label htmlFor="hex">Hex</label>
        <ColorInput name="hex" initialColor={initialColor.hex} />
        <label htmlFor="contrastText">Contrast Text</label>
        <ColorInput
          name="contrastText"
          initialColor={initialColor.contrastText}
        />
        <button className="submit-button" type="submit">
          {editMode ? "UPDATE COLOR" : "ADD COLOR"}
        </button>
      </form>
    </>
  );
}
