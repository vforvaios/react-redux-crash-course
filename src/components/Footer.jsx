import AnotherDialog from "./AnotherDialog";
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
      <AnotherDialog open={toggle} onClose={setToggle} />
    </div>
  );
};

export default Footer;
