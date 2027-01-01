import { Link } from "react-router-dom";
import FoodImage from "./FoodImage";
import { RatingStar } from "./Icons";

const RestaurantCard = ({ restaurant }) => {
  const { id, name, imageId, emoji, cuisines, rating, deliveryTime, area, offer } =
    restaurant;

  return (
    <Link to={`/restaurants/${id}`} className="card">
      <div className="card-image">
        <FoodImage imageId={imageId} emoji={emoji} name={name} />
        {offer && <div className="card-offer">{offer}</div>}
      </div>
      <div className="card-body">
        <h3 className="truncate">{name}</h3>
        <p className="card-meta">
          <RatingStar />
          {rating || "New"}
          {deliveryTime && <span>• {deliveryTime} mins</span>}
        </p>
        <p className="card-text truncate">{cuisines.join(", ")}</p>
        <p className="card-text truncate">{area}</p>
      </div>
    </Link>
  );
};

export default RestaurantCard;
