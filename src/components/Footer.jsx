/* eslint-disable react-refresh/only-export-components */
import AnotherDialog from "./AnotherDialog";
import withToggle from "./hocs/withToggle";

const Footer = ({ cartItems, toggle, setToggle }) => {
  return (
    <div className="footer">
      <div>Footer</div>
      <div className="flex justifyContentBetween alignItemsCenter">
        <span>{cartItems}</span>
      </div>
      <button onClick={() => setToggle(true)}>Open Another dialog</button>
      <AnotherDialog open={toggle} onClose={setToggle} />
    </div>
  );
};

export default withToggle(Footer);
