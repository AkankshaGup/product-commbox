import {
  createBrowserRouter,
} from "react-router-dom";
import Layout from "./Layout.jsx";
import Products from "../product/index.jsx";
import ProductDetails from "../product-details/index.js";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    // errorElement: <NotFound />,
    children: [
      {
        path: "products",
        element: <Products />,
      },
      {
        path: "products/:id",
        element: <ProductDetails />,
      },
    ],
  },
]);