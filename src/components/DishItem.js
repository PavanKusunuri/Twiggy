import FoodImage from "./FoodImage";
import QuantityButton from "./QuantityButton";
import VegMark from "./VegMark";
import { useCart } from "../utils/CartContext";
import { formatPrice } from "../utils/constants";

const DishItem = ({ dish, restaurant }) => {
  const { items, add, remove } = useCart();
  const quantity = items.find((item) => item.id === dish.id)?.quantity ?? 0;

  return (
    <li className="dish">
      <div className="dish-info">
        <VegMark isVeg={dish.isVeg} />
        <h4>{dish.name}</h4>
        <p className="dish-price">{formatPrice(dish.price)}</p>
        <p className="dish-description">{dish.description}</p>
      </div>
      <div className="dish-side">
        <div className="dish-image">
          <FoodImage
            imageId={dish.imageId}
            emoji={dish.emoji}
            name={dish.name}
            width={300}
          />
        </div>
        <QuantityButton
          name={dish.name}
          quantity={quantity}
          onAdd={() => add(dish, restaurant)}
          onRemove={() => remove(dish.id)}
        />
      </div>
    </li>
  );
};

export default DishItem;
