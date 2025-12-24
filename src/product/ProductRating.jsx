import React from "react";
import { Box, Typography } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

function ProductRating({ rating }) {
  const roundedRating = Math.round(rating);

  return (
    <Box display="flex" alignItems="center">
      {Array.from({ length: roundedRating }, (_, i) => (
        <StarIcon key={i} fontSize="small" sx={{ color: "warning.main" }} />
      ))}

      <Typography variant="body2" sx={{ ml: 0.5 }}>
        {rating}
      </Typography>
    </Box>
  );
}

export default ProductRating;