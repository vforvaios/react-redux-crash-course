import Header from "./Header";
import Footer from "./Footer";
import { useState } from "react";

const ReactCourse = () => {
  const [cartItems, setCartItems] = useState(0);
  return (
    <>
      <Header cartItems={cartItems} setCartItems={setCartItems} />
      <div className="main-wrapper">Hi</div>;
      <Footer cartItems={cartItems} />
    </>
  );
};

export default ReactCourse;
