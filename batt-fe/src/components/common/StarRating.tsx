import Rating from "@mui/material/Rating";
import type { SxProps, Theme } from "@mui/material/styles";

interface StarRatingProps {
  rating: number;
  setRating?: (rating: number) => void;
  readOnly?: boolean;
  size?: "small" | "medium" | "large";
}

const StarRating: React.FC<StarRatingProps> = ({
  rating,
  setRating,
  readOnly = false,
  size = "medium",
}) => {
  const handleChange = (
    _event: React.SyntheticEvent,
    newValue: number | null,
  ) => {
    if (setRating && newValue !== null) {
      setRating(newValue * 2);
    }
  };

  const sxProps: SxProps<Theme> = {
    "& .MuiRating-iconFilled": {
      color: "#ffc107",
    },
    "& .MuiRating-iconHover": {
      color: "#ffb300",
    },
  };

  return (
    <Rating
      name="star-rating"
      value={rating / 2}
      onChange={handleChange}
      precision={0.5}
      max={5}
      readOnly={readOnly}
      size={size}
      sx={sxProps}
    />
  );
};

export default StarRating;
