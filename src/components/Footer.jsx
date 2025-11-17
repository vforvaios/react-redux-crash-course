import useCounter from "../hooks/useCounter";

const Footer = () => {
  const { counter } = useCounter();
  return (
    <div className="footer">
      <h3 style={{ textTransform: "uppercase" }}>
        What happens when we want this counter to be also displayed in here?
        {counter}
      </h3>
    </div>
  );
};

export default Footer;
