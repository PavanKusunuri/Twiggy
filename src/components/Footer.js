import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>
        <strong>Twiggy</strong>
        <p>A React learning project inspired by Swiggy. Not affiliated with Swiggy. Restaurants and menus are made up.</p>
      </div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About us</Link>
        <Link to="/contact">Contact us</Link>
        <Link to="/credits">Photo credits</Link>
      </nav>
    </div>
  </footer>
);

export default Footer;
