import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { styled } from "@mui/material/styles";
import SearchIcon from '@mui/icons-material/Search';
import Grid from "@mui/material/Grid";
import CategoryDropdown from "./CategoryDropdown.jsx";
import SortingDropdown from "./SortingDropdown.jsx";
import { useProducts } from "../store/ProductContext.jsx";

const FullWidthTextField = styled(TextField)({
    width: "100%",
});

export default function ProductHeader() {
    const { setSearchQuery } = useProducts();
    return (
        <Grid container spacing={2} marginBottom={4} >
            <Grid size={{ xs: 12, md: 6, sm: 6 }}>
                <FullWidthTextField
                    placeholder="Search"
                    size="small"
                    onChange={(e)=>setSearchQuery(e.target.value)}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }}
                /></Grid>
            <Grid size={{ xs: 6, md: 3, sm: 3, }}>
                <CategoryDropdown />
            </Grid>
            <Grid size={{ xs: 6, md: 3, sm: 3, }}>
                <SortingDropdown />
            </Grid>
        </Grid>
    );
}
