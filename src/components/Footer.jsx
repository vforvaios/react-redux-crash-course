const Footer = ({ cartItems }) => {
  return (
    <div className="footer">
      <div>Footer</div>
      {/* NOW WE NEED CART ITEMS ALSO IN FOOTER */}
      <div className="flex justifyContentBetween alignItemsCenter">
        <span>{cartItems}</span>
      </div>
    </div>
  );
};

export default Footer;
