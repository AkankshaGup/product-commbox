import { useProducts } from "../store/ProductContext.jsx";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function SortingDropdown() {
  
  const {setSorting} = useProducts();
  return (
    <FormControl fullWidth variant="outlined" size="small">
      <InputLabel id="category-label">Price: low-to-high</InputLabel>
      <Select
        labelId="category-label"
        label="Price: low-to-high"
         onChange={(e) => setSorting(e.target.value)}
      >
        <MenuItem value="Newest">Newest</MenuItem>
        <MenuItem value="Oldest">Oldest</MenuItem>
        <MenuItem value="low-to-high">Price: low-to-high</MenuItem>
        <MenuItem value="high-to-low">Price: high-to-low</MenuItem>
      </Select>
    </FormControl>
  );
}
