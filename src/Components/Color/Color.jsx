import { useState } from "react";
import "./Color.css";
import ColorForm from "../ColorForm/ColorForm";

export default function Color({ color, onDeleteColor, onEditColor }) {
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [editMode, setEditMode] = useState(false);

  return (
    <li className="color-card" style={{ background: color.hex }}>
      <p className="color-card-headline">{color.hex}</p>
      <p style={{ color: color.contrastText, fontWeight: "bold" }}>
        {color.role}
      </p>
      <p style={{ color: color.contrastText }}>
        contrast: {color.contrastText}
      </p>
      {deleteConfirm ? (
        <>
          <button onClick={() => setDeleteConfirm(false)}>CANCEL</button>
          <button onClick={onDeleteColor}>DELETE</button>
        </>
      ) : (
        !editMode && (
          <button onClick={() => setDeleteConfirm(true)}>DELETE</button>
        )
      )}
      {editMode ? (
        <>
          <ColorForm
            initialColor={color}
            editMode
            onSubmit={(data) => {
              console.log("data: ", data);

              onEditColor(color.id, data);
              setEditMode(false);
            }}
          />
          <button
            onClick={() => {
              setEditMode(false);
            }}
          >
            CANCEL
          </button>
        </>
      ) : (
        !deleteConfirm && (
          <button onClick={() => setEditMode(true)}>EDIT</button>
        )
      )}
    </li>
  );
}
