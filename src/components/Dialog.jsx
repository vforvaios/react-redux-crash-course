import React from "react";

const Dialog = ({ open, onClose, children }) => {
  return (
    open && (
      <div className="dialog">
        <p style={{ backgroundColor: "lavender" }}>
          This is a dialog triggered by the HOC component
        </p>
        <div>{children}</div>
        <div style={{ backgroundColor: "lavenderblush" }}>
          <button onClick={() => onClose(false)}>Close</button>
        </div>
      </div>
    )
  );
};

export default Dialog;
