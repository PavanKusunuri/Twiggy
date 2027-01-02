// The mock data has no photos, so each picture is an emoji on a coloured tile.
const FoodImage = ({ emoji, name }) => {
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
