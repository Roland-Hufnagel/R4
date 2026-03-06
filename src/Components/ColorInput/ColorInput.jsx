import { useState } from "react";
import "./ColorInput.css";

export default function ColorInput({ name, initialColor }) {
  const [color, setColor] = useState(initialColor);
  
  function changeColor(event) {
    setColor(event.target.value);
  }
  return (
    <section>
      <input type="text" id={name} value={color} onChange={changeColor} />
      <input type="color" name={name} value={color} onChange={changeColor} />
    </section>
  );
}
