import Upper from "./react/Upper";
import useCounter from "../hooks/useCounter";

const MainContent = () => {
  const { counter, setCounter } = useCounter();
  return (
    <div style={{ backgroundColor: "#ccc", padding: "12px" }}>
      <h3>Main Content component</h3>
      <div className="upper">
        <Upper counter={counter} />
      </div>

      <button onClick={() => setCounter(counter + 1)}>Add counter</button>
    </div>
  );
};

export default MainContent;
