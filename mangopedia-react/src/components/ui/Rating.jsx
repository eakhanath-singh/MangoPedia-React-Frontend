import { useState } from "react";
function Rating({ value = 0, size = "medium", onChange = null }) {
  const [hover, setHover] = useState(0);
  // if on change is having any change
  const isInteractive = !!onChange;
  // set size based on size values from OrderDetailsModal
  const sizeClass =
    size === "large" ? "fs-6" : size === "large" ? "fs-4" : "fs-5";
  // render the star
  const renderStar = (index) => {
    const rating = isInteractive ? hover || value : value;
    const isFilled = index <= rating;
    const roundedRating = Math.round(rating * 2) / 2; // round value to the nearest like 0.5
    const isHalf =
      !isInteractive &&
      roundedRating % 1 === 0.5 &&
      index === Math.ceil(roundedRating); // ceil will give greater value like Math.ceil(4.1) -- 5

    return (
      <i
        key={index}
        className={`bi ${isHalf ? "bi-star-half" : isFilled ? "bi-star-fill" : "bi-star"} ${isFilled || isHalf ? "text-warning" : "text-muted"} me-1${size}`}
        onMouseEnter={() => isInteractive && setHover(index)}
        onMouseLeave={() => isInteractive && setHover(0)}
        onClick={() => isInteractive && onChange(index)}
      ></i>
    );
  };
  return (
    <div className="d-lex align-items-center">
      <div className="d-flex">{[1, 2, 3, 4, 5].map(renderStar)}</div>
    </div>
  );
}

export default Rating;
