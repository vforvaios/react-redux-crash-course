/* eslint-disable react-refresh/only-export-components */
import withToggle from "./hocs/withToggle";
import Dialog from "./Dialog";

const MainComponent = ({ toggle, setToggle }) => {
  return (
    <div>
      Hi<button onClick={() => setToggle(true)}>Open Dialog component</button>
      <Dialog open={toggle} onClose={setToggle} />
    </div>
  );
};

export default withToggle(MainComponent);
