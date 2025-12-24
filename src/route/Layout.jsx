import { Outlet } from "react-router-dom";
import Typography from '@mui/material/Typography';
import Container from "@mui/material/Container";

export default function Layout() {
    return (
         <Container sx={{ padding: "20px" }}>
        
            <main style={{ padding: "16px" }}>
                <Outlet />
            </main>
        </Container>
    );
}
