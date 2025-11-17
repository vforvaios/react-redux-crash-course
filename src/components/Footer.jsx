import Dialog from "./Dialog";
import useToggle from "./hooks/useToggle";

const Footer = ({ cartItems }) => {
  const { toggle, setToggle } = useToggle();

  return (
    <div className="footer">
      <div>Footer</div>
      <div className="flex justifyContentBetween alignItemsCenter">
        <span>{cartItems}</span>
      </div>
      <button onClick={() => setToggle(true)}>Open Another dialog</button>
      <Dialog open={toggle} onClose={setToggle}>
        Different message here! U SEE?
      </Dialog>
    </div>
  );
};

export default Footer;
