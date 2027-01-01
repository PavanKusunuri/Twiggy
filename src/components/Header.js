import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CITY } from "../utils/constants";
import { useCart } from "../utils/CartContext";
import { CartIcon, Logo, PinIcon, UserIcon } from "./Icons";

const Header = () => {
  const [signedIn, setSignedIn] = useState(false);
  const { count } = useCart();

  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <Logo />
          <span>Twiggy</span>
        </Link>
        <span className="location">
          <PinIcon /> {CITY}
        </span>
        <nav className="nav">
          <NavLink to="/" end className="nav-link hide-small">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-link hide-small">
            About us
          </NavLink>
          <NavLink to="/contact" className="nav-link hide-small">
            Contact us
          </NavLink>
          <button
            type="button"
            className="nav-link"
            onClick={() => setSignedIn(!signedIn)}
          >
            <UserIcon /> {signedIn ? "Sign out" : "Sign in"}
          </button>
          <NavLink to="/cart" className="nav-link">
            <span className="cart-icon">
              <CartIcon />
              {count > 0 && <span className="badge">{count}</span>}
            </span>
            Cart
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
