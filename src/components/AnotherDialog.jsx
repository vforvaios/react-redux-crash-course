const AnotherDialog = ({ open, onClose }) => {
  return (
    open && (
      <div className="dialog">
        This is ANOTHER dialog triggered by the HOC component from the footer
        this time!
        <div>
          <button onClick={() => onClose(false)}>Close</button>
        </div>
      </div>
    )
  );
};

export default AnotherDialog;
