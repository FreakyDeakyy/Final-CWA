import shoppingCart from "../assets/shopping-cart-outline.svg";
import logo from "../assets/open-cardboard-box.svg";

function Header({ count, searchTerm, onSearchChange }) {
  return (
    <div className="header">
      <div className="logo">
        <img src={logo} className="logo" alt="Logo" />
      </div>
      <div className="searchBar">
        <input
          type="search"
          placeholder="Search for products,categories or descriptions"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <div className="cart">
        <img src={shoppingCart} className="cart" alt="Shopping Cart" />
        <span className="cartCount">{count}</span>
      </div>
    </div>
  );
}
export default Header;
