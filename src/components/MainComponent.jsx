import Dialog from "./Dialog";
import useToggle from "./hooks/useToggle";

const MainComponent = () => {
  const { toggle, setToggle } = useToggle();
  return (
    <div>
      <p>Hi</p>
      <div>
        <button onClick={() => setToggle(true)}>
          OPEN MODAL WITH A CONFIRMATION MESSAGE
        </button>
      </div>
      <Dialog open={toggle} onClose={setToggle}>
        Are you sure you want to delete this?
      </Dialog>
    </div>
  );
};

export default MainComponent;
