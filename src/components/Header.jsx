import { NavLink } from "react-router-dom";
import Cart from "./react/Cart";

const Header = () => {
  return (
    <div className="flex justifyContentBetween alignItemsCenter">
      <ul className="menu">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/react">React</NavLink>
        </li>
        <li>
          <NavLink to="/redux">Redux</NavLink>
        </li>
      </ul>
      <Cart />
    </div>
  );
};

export default Header;
