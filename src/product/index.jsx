import ProductHeader from "./ProductHeader.jsx";
import ProductList from "./ProductList.jsx";
import { Typography } from "@mui/material";
import { ProductProvider } from "../store/ProductContext.jsx";

export default function Product() {
    return (
        <ProductProvider>
              <Typography variant="h5" >
                Product Catalog
            </Typography>
            <Typography variant="body1" marginBottom={4}>
                Discover our wide selection of quality products
            </Typography>
            <ProductHeader />
            <ProductList />
        </ProductProvider>

    );
}
