import { useState } from "react";
import { imageUrl } from "../utils/constants";

// Shows the Swiggy image, or a coloured tile if there is none or it fails.
const FoodImage = ({ imageId, emoji = "🍽️", name, width = 660 }) => {
  const [failed, setFailed] = useState(false);

  if (imageId && !failed) {
    return (
      <img
        className="food-image"
        src={imageUrl(imageId, width)}
        alt={name}
        loading="lazy"
        onError={() => setFailed(true)}
      />
    );
  }

  const hue = [...name].reduce((sum, char) => sum + char.charCodeAt(0), 0) % 50;
  return (
    <div
      className="food-image food-placeholder"
      style={{ "--hue": hue }}
      role="img"
      aria-label={name}
    >
      <span>{emoji}</span>
    </div>
  );
};

export default FoodImage;
