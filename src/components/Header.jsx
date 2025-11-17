import { NavLink } from "react-router-dom";
import Cart from "./Cart";

const Header = ({ cartItems, setCartItems }) => {
  return (
    <div className="flex justifyContentBetween alignItemsCenter">
      <ul className="menu">
        <li></li>
        <li>
          <NavLink to="/">React</NavLink>
        </li>
        <li>
          <NavLink to="/redux">Redux</NavLink>
        </li>
      </ul>
      <Cart cartItems={cartItems} setCartItems={setCartItems} />
    </div>
  );
};

export default Header;
