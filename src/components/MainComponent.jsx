import Dialog from "./Dialog";
import useToggle from "./hooks/useToggle";

const MainComponent = () => {
  const { toggle, setToggle } = useToggle();
  return (
    <div>
      Hi<button onClick={() => setToggle(true)}>Open Dialog component</button>
      <Dialog open={toggle} onClose={setToggle} />
    </div>
  );
};

export default MainComponent;
