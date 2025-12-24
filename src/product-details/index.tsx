;
import ProductDetailsHeader from "./ProductDetailsHeader.jsx";
import ProductDetailesFooter from "./ProductDetailsFooter.jsx";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Box from '@mui/material/Box';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Typography from '@mui/material/Typography';
import { useNavigate } from "react-router-dom";

export default function ProductDetails() {
  const { id } = useParams();
  const [productDetails, setProductDetails] = useState(null);
const navigate = useNavigate();
  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((response) => response.json())
      .then((data) => setProductDetails(data))
      .catch((error) => console.error('Error fetching product details:', error));

  }, [id]);
  return (<>
 <Box
  display="flex"
  alignItems="center"
  gap={1}
  sx={{ cursor: "pointer", width: "fit-content",marginBottom:4 }}
  onClick={() => navigate(-1)}
>
  <ArrowBackIcon fontSize="small" />

  <Typography
    variant="body2"
    color="text.secondary"
  >
    Back to Products
  </Typography>
</Box>
    <ProductDetailsHeader productDetails={productDetails} />
    <ProductDetailesFooter productDetails={productDetails} />
  </>
  );
}
