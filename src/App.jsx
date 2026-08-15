import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import MenuAll from "./pages/MenuAll";
import MenuCategory from "./pages/MenuCategory";
import MenuItemDetails from "./pages/MenuItemDetails";
import Reservations from "./pages/Reservations";
import Orders from "./pages/Orders";
import About from "./pages/About";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        {/* Nested Menu Routes */}
        <Route path="/menu" element={<Menu />}>

          <Route index element={<MenuAll />} />

          <Route
            path="category/:categoryName"
            element={<MenuCategory />}
          />

        </Route>

        {/* Dynamic Menu Item Route */}
        <Route
          path="/menu/item/:itemId"
          element={<MenuItemDetails />}
        />

        <Route
          path="/reservations"
          element={<Reservations />}
        />

        <Route
          path="/orders"
          element={<Orders />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* 404 */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Footer />
    </>
  );
}

export default App;