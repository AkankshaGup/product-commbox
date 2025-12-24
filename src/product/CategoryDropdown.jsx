import { useProducts } from "../store/ProductContext.jsx";
import { FormControl, InputLabel, Select, MenuItem, Typography } from "@mui/material";

export default function CategoryDropdown() {

  const { setCategory, categoryList ,category} = useProducts();

  return (
    <FormControl fullWidth variant="outlined" size="small">
      <InputLabel id="category-label">Category</InputLabel>
      <Select
        labelId="category-label"
        label="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <MenuItem aria-label="None" value="" ><em>None</em></MenuItem>
        {categoryList && categoryList.map((cat) => (
          <MenuItem value={cat.name}><Typography key={cat.name} variant="body2">{cat.name}</Typography></MenuItem>
                  ))}
      </Select>
    </FormControl>
  );
}
