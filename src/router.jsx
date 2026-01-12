import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./routes/Home";
import About from "./routes/About";
import Products from "./routes/Products";
import ProductDetails from "./routes/ProductDetails";
import { produkter } from "./data/produkter";
import { data } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <h1>Error in routing</h1>,
    children: [
      { index: true, element: <Home /> },

      {
        path: "about",
        element: <About />,
        children: [
          {
            path: "employees",
            element: (
              <>
                <h1>Våre ansatte</h1>
                <ul>
                  <li>Fredirk</li>
                  <li>Jøgge</li>
                  <li>lilly</li>
                </ul>
              </>
            ),
          },
        ],
      },

      { path: "products", element: <Products /> },
      {
        path: "products/:id",
        element: <ProductDetails />,
        errorElement: <h1>ingen produkt funnet</h1>,
        loader: ({ params }) => {
          const produkt = produkter.find((p) => p.id === params.id);
          if (!produkt) {
            throw data(null, { status: 404 });
          }
          return produkt;
        },
      },
    ],
  },
  { path: "*", element: <h1>404 not found</h1> },
]);
