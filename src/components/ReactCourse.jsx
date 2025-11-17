import Header from "./Header";
import Footer from "./Footer";
import MainComponent from "./MainComponent";
import { useState } from "react";

const ReactCourse = () => {
  const [cartItems, setCartItems] = useState(0);

  const handleIncreaseCounterTwice = () => {
    setCartItems((prev) => prev + 1);
    setCartItems((prev) => prev + 1);
  };
  return (
    <>
      <Header cartItems={cartItems} setCartItems={handleIncreaseCounterTwice} />
      <div className="main-wrapper">
        <MainComponent />
      </div>
      <Footer cartItems={cartItems} />
    </>
  );
};

export default ReactCourse;
