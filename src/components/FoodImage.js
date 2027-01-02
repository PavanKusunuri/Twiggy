const FoodImage = ({ src, alt }) => (
  <img className="food-image" src={src} alt={alt} loading="lazy" />
);

export default FoodImage;
