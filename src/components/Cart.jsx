const Cart = ({ cartItems, setCartItems }) => {
  return (
    <div className="flex justifyContentBetween alignItemsCenter">
      <span>{cartItems}</span>
      <button onClick={() => setCartItems(cartItems + 1)}>Add Item</button>
    </div>
  );
};

export default Cart;
