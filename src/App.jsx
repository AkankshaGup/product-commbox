import {
  RouterProvider
} from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { router } from "./route/route-config.jsx";

const theme = createTheme();



export default function App() {
  return <ThemeProvider theme={theme}>
    <CssBaseline />
    <RouterProvider router={router} />
    </ThemeProvider>;
}
