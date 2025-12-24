import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ProductRating from './ProductRating.jsx';
import { styled } from "@mui/material/styles";
import { useNavigate} from 'react-router-dom';

const StyledCard = styled(Card)(({ theme }) => ({
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  cursor: "pointer",

  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow: theme.shadows[6],
  },
}));

export default function ProductCard({product}) {
  const navigate = useNavigate();
  const handleCardClick = () => {
    navigate(`/products/${product.id}`);
  };

  return (
   <StyledCard onClick={handleCardClick}>
    <CardMedia
    image={product.thumbnail}
     component="img"
        alt={product.title}
        height="140"
    />
    <CardContent>
      <Typography variant="body2">
        {product.title}
      </Typography >
        <ProductRating rating={product.rating} />
      <Typography variant="body2" color="text.secondary">
        ${product.price}
      </Typography>
      
    </CardContent>
   </StyledCard>
  );
}
