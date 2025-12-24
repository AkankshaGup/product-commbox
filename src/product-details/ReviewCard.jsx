import {
    Card,
    CardContent,
    Typography,
    Box,
    Rating,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

const ReviewCard = ({ review }) => {
    return (
        <Card
            sx={{
                borderRadius: 2,
                boxShadow: "0px 1px 4px rgba(0,0,0,0.08)",
            }}
        >
            <CardContent>
                <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="flex-start"
                    gap={2}
                >
                    {/* Left Section */}
                    <Box>
                        <Typography variant="subtitle1" fontWeight={600}>
                            {review?.reviewerName}
                        </Typography>

                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 1 }}
                        >
                            {review?.reviewerEmail}
                        </Typography>

                        <Typography variant="body2">
                            {review?.comment}
                        </Typography>
                    </Box>

                    {/* Right Section */}
                    <Box textAlign="right">
                        {Array.from({ length: review?.rating }, (_, i) => (
                            <StarIcon key={i} fontSize="small" sx={{ color: "warning.main" }} />
                        ))}
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            display="block"
                            sx={{ mt: 0.5 }}
                        >
                            {new Date(review?.date).toLocaleDateString("en-US", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                            })}
                        </Typography>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
};

export default ReviewCard;
