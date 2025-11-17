import React from "react";

const Dialog = ({ open, onClose }) => {
  return (
    open && (
      <div className="dialog">
        This is a dialog triggered by the HOC component
        <div>
          <button onClick={() => onClose(false)}>Close</button>
        </div>
      </div>
    )
  );
};

export default Dialog;
