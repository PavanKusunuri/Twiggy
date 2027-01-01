const Shimmer = ({ type = "grid" }) => {
  if (type === "menu") {
    return (
      <div className="container narrow" aria-busy="true" aria-label="Loading menu">
        <div className="shimmer shimmer-panel" />
        {[1, 2, 3, 4].map((row) => (
          <div key={row} className="shimmer shimmer-row" />
        ))}
      </div>
    );
  }

  return (
    <div
      className="container grid shimmer-grid"
      aria-busy="true"
      aria-label="Loading restaurants"
    >
      {Array.from({ length: 8 }, (_, index) => (
        <div key={index}>
          <div className="shimmer shimmer-image" />
          <div className="shimmer shimmer-line" />
          <div className="shimmer shimmer-line short" />
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
