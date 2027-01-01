const VegMark = ({ isVeg }) => (
  <span
    className={isVeg ? "veg-mark" : "veg-mark non-veg"}
    role="img"
    aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
  />
);

export default VegMark;
