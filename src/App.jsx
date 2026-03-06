import { initialColors } from "./lib/colors";
import Color from "./Components/Color/Color";
import "./App.css";
import { useState } from "react";
import ColorForm from "./Components/ColorForm/ColorForm";
import { uid } from "uid";

function App() {
  const [colors, setColors] = useState(initialColors);
  console.log("colors: ", colors);

  function handleAddColor(newColor) {
    setColors([{ ...newColor, id: uid() }, ...colors]);
  }
  function handleDeleteColor(idToDelete) {
    setColors(colors.filter((color) => color.id !== idToDelete));
  }
  function handleEditColor(idToEdit, updatedColor) {
    console.log(idToEdit, updatedColor);
    setColors(
      colors.map((color) => {
        return color.id === idToEdit ? { ...color, ...updatedColor } : color;
      }),
    );
  }
  return (
    <>
      <h1>Theme Creator</h1>
      <ColorForm onSubmit={handleAddColor} />
      {colors.length > 0 ? (
        <ul>
          {colors.map((color) => (
            <Color
              key={color.id}
              color={color}
              onDeleteColor={() => {
                handleDeleteColor(color.id);
              }}
              onEditColor={handleEditColor}
            />
          ))}
        </ul>
      ) : (
        <p>No colors yet. Start creating some...</p>
      )}
    </>
  );
}

export default App;
