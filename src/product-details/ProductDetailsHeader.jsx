import { useTheme } from '@mui/material/styles';
import { styled } from "@mui/material/styles";
import {
  Box, Chip, Card, CardContent, Divider,
  Typography, Stack, CardMedia, Button
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';
import ProductRating from '../product/ProductRating.jsx';

export const StockChip = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "backgroundColor",
})(({ backgroundColor, theme }) => ({
  backgroundColor: backgroundColor ? theme.palette.grey[200] : '#000',
  marginRight: theme.spacing(1),
  color: backgroundColor ? '#0009' : "#fff",
  fontWeight: 500,
}));


export default function ProductDetailsHeader({ productDetails }) {

  console.log("productDetails", productDetails);
  function SpecItem({ label, value }) {
    return (
      <Box>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" fontWeight={500}>
          {value}
        </Typography>
      </Box>
    );
  }
  return (
    <Card sx={{ display: 'flex' }}>
      <CardMedia
        component="img"
        sx={{ width: '50%',height: 'auto', objectFit: 'contain', p: 2 }}
        image={productDetails?.thumbnail}
        alt={productDetails?.title}
      />
      <CardContent >
        <div>
          <StockChip label={productDetails?.category} backgroundColor="#0009" />
          <StockChip label={productDetails?.stock > 0 ? 'In Stock' : 'Out of Stock'} />
        </div>
        <Typography component="div" variant="h7" marginTop={1}>
          {productDetails?.title}
        </Typography>
        <Typography
          variant="subtitle1"
          component="div"
          sx={{
            color: 'text.secondary',
            width: '70%',
            whiteSpace: 'normal',  // ensures text wraps
            wordBreak: 'break-word',
          }}
        >
          {productDetails?.description}
        </Typography>
        <ProductRating rating={productDetails?.rating} />
        <br />
        <small>Price</small>
        <Typography component="div" variant="h6">

          ${productDetails?.price}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 4,
          }}
        >
          <div>
            <SpecItem label="Brand" value={productDetails?.brand} />
            <SpecItem
              label="Stock"
              value={`${productDetails?.stock} units available`}
            />
            <SpecItem label="Dimensions" value={
              `${productDetails?.dimensions.width} x ${productDetails?.dimensions.height} x ${productDetails?.dimensions.depth} mm`
            } />
          </div>
          <div>
            <SpecItem label="SKU" value={productDetails?.sku} />
            <SpecItem label="Weight" value={productDetails?.weight} />
          </div>
        </Box>

        <Typography variant="caption" color="text.secondary">
          Tags
        </Typography>
        <div>
          {productDetails?.tags.length > 0 &&
            productDetails?.tags.map((tag) => <Chip key={tag} label={tag} sx={{ mr: 1 }} variant='outlined' />)}
        </div>

        <Button variant="contained"
          startIcon={<ShoppingCartCheckoutIcon />}
          marginTop={2}
          marginBottom={2}
          sx={{ mt: 2, backgroundColor: '#000', color: '#fff', width: '100%' }}
        >Order Now</Button>
        <Typography variant="caption" color="text.secondary" marginRight={2}>
          <LocalShippingIcon sx={{ fontSize: 14, verticalAlign: 'middle', mr: 0.5 }} />
          Fast Shipping
        </Typography>
        <Typography variant="caption" color="text.secondary">
          <VerifiedUserIcon sx={{ fontSize: 14, verticalAlign: 'middle', mr: 0.5 }} />
          Secure Payment
        </Typography>
      </CardContent>
    </Card>
  );
}