import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ReviewCard from './ReviewCard.jsx';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function ProductDetailesFooter({ productDetails }) {
    return (
        <div>
            <Typography variant="body2" fontWeight={500} marginTop={4} marginBottom={1}>
                Additional Information
            </Typography>
            <Accordion>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel1-content"
                    id="panel1-header"
                >
                    <Typography variant="caption" color="text.secondary">Warranty Information</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <Typography variant="body2" fontWeight={500}  color="text.secondary">{productDetails?.warrantyInformation}</Typography>

                </AccordionDetails>
            </Accordion>
            <Accordion>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel2-content"
                    id="panel2-header"
                >
                    <Typography variant="caption" color="text.secondary">Shipping Information</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <Typography variant="body2" fontWeight={500}  color="text.secondary">{productDetails?.shippingInformation}</Typography>

                </AccordionDetails>
            </Accordion>
            <Accordion>
                <AccordionSummary
                    expandIcon={<ExpandMoreIcon />}
                    aria-controls="panel3-content"
                    id="panel3-header"
                >
                    <Typography variant="caption" color="text.secondary">Return Policy</Typography>
                </AccordionSummary>
                <AccordionDetails>
                    <Typography variant="body2" fontWeight={500}  color="text.secondary">{productDetails?.returnPolicy}</Typography>
                </AccordionDetails>
            </Accordion>

            <Typography variant="body2" fontWeight={500} marginTop={4}>
                Customer Reviews
            </Typography>
            {productDetails?.reviews?.length > 0 ? (
                productDetails.reviews.map((review, index) => (
                    <div key={index} style={{ marginTop: '16px' }}>
                        <ReviewCard review={review} />
                    </div>
                ))
            ) : (
                <Typography variant="body2" color="text.secondary">No reviews yet.</Typography>
            )}
        </div>
    );
}
