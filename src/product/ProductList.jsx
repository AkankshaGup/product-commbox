import React, { useEffect, useState } from "react";
import {Grid, Typography} from "@mui/material";
import ProductCard from "./ProductCard.jsx";
import { useProducts } from "../store/ProductContext.jsx";

export default function ProductList() {
    const {filteredProducts} = useProducts();

    return (
        <>
        <Typography variant="body1" marginBottom={1}>{`Showing ${filteredProducts?.limit } out of ${filteredProducts?.total }`}</Typography>
            <Grid container spacing={2}>
                {filteredProducts?.products && filteredProducts.products.map((product) => (
                    <Grid size={{ sm:4, xs: 12, md: 3 }} key={product.id}>
                        <ProductCard product={product} />
                    </Grid>
                ))}
            </Grid>
        </>
    );
}
