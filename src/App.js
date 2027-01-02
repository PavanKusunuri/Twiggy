import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Body from "./components/Body";
import About from "./components/About";
import Contact from "./components/Contact";
import Credits from "./components/Credits";
import Cart from "./components/Cart";
import ErrorPage from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";
import { CartProvider } from "./utils/CartContext";
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  ScrollRestoration,
} from "react-router-dom";

const AppLayout = () => {
  return (
    <CartProvider>
      <div className="app">
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
      </div>
    </CartProvider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      { path: "/", element: <Body /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      { path: "/cart", element: <Cart /> },
      { path: "/credits", element: <Credits /> },
      { path: "/restaurants/:resId", element: <RestaurantMenu /> },
    ],
    errorElement: <ErrorPage />,
  },
], {
  // Set by scripts/build-pages.js; the app sits at the root everywhere else.
  basename: process.env.BASE_PATH || "/",
});

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<RouterProvider router={appRouter} />);
