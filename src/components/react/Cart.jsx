import { useState } from "react";

const Cart = () => {
  const [cartItems, setCartItems] = useState(0);

  return (
    <div className="flex justifyContentBetween alignItemsCenter">
      <span>{cartItems}</span>
      <button onClick={() => setCartItems(cartItems + 1)}>Add Item</button>
    </div>
  );
};

export default Cart;
