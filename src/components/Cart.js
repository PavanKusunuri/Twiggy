import { Link } from "react-router-dom";
import QuantityButton from "./QuantityButton";
import VegMark from "./VegMark";
import { useCart } from "../utils/CartContext";
import { formatPrice } from "../utils/constants";

const Cart = () => {
  const { restaurant, items, total, add, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container empty">
        <h2>Your cart is empty</h2>
        <p>You can go to the home page to view more restaurants.</p>
        <Link to="/" className="primary-btn">
          See restaurants near you
        </Link>
      </div>
    );
  }

  return (
    <div className="container narrow cart">
      <div className="section-head">
        <div>
          <h1>
            <Link to={`/restaurants/${restaurant.id}`}>{restaurant.name}</Link>
          </h1>
          <p className="info-muted">{restaurant.area}</p>
        </div>
        <button type="button" className="chip" onClick={clear}>
          Empty cart
        </button>
      </div>

      <ul className="cart-items">
        {items.map((item) => (
          <li key={item.id}>
            <VegMark isVeg={item.isVeg} />
            <span className="cart-name">{item.name}</span>
            <QuantityButton
              name={item.name}
              quantity={item.quantity}
              onAdd={() => add(item, restaurant)}
              onRemove={() => remove(item.id)}
            />
            <span className="cart-price">
              {formatPrice(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <p className="cart-total">
        <span>Item total</span>
        <span>{formatPrice(total)}</span>
      </p>
      <p className="info-muted">Checkout and payment aren't part of this project.</p>
    </div>
  );
};

export default Cart;
