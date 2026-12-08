import React from "react";
import "./App.css";
import { createBrowserRouter, RouterProvider, Router } from "react-router-dom";

import Home from "./pages/home/Home";
import About from "./pages/about/About";
import Contact from "./pages/contact/Contact";
import Shop from "./pages/shop/Shop";
import Cart from "./pages/cart/Cart";
import Account from "./pages/account/Account";
import Orders from "./pages/orders/Orders";
import NotFound from "./pages/notFound/NotFound";
import Deals from "./pages/deals/Deals";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  { path: "/about", element: <About /> },
  { path: "/contact", element: <Contact /> },
  { path: "/shop", element: <Shop /> },
  { path: "/cart", element: <Cart /> },
  { path: "/account", element: <Account /> },
  { path: "/orders", element: <Orders /> },
  { path: "/deals", element: <Deals /> },
  { path: "*", element: <NotFound /> },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
