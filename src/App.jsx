
// Importing routing components to navigate between website pages
import { BrowserRouter, Link, Route, Routes, useLocation } from "react-router-dom";

// Importing all page components
import Home from "./Home.jsx";
import Veg from "./Veg.jsx";
import NonVeg from "./NonVeg.jsx";
import AboutUs from "./Aboutus.jsx";
import Cart from "./Cart.jsx";
import Register from "./Register.jsx";
import Login from "./Login.jsx";

import { useSelector } from "react-redux";
import "./App.css";

function Navbar() {

  // Gets cart items from the Redux store
  const cartItems = useSelector((state) => state.cart);

  // Gets the current page URL to highlight the active link
  const location = useLocation();

  // Gets the logged-in user's details from localStorage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));

  // Handles logout functionality
  let logoutLogics = () => {

    // Removes the logged-in user's details
    localStorage.removeItem("loggedInUser");

    // Reloads the page after logout
    window.location.reload();
  }

  // Displays the navigation bar on the website
  return (
    <header className="main-navbar">

      {/* Website logo redirects users to the Home page */}
      <Link to="/home" className="nav-logo">
        🌿 Fresh<span>Mart</span>
      </Link>

      <nav className="nav-menu">

        {/* Highlights Home when it is the current page */}
        <Link
          to="/home"
          className={location.pathname === "/home" ? "active" : ""}
        >
          🏠 Home
        </Link>

        <Link
          to="/veg"
          className={location.pathname === "/veg" ? "active" : ""}
        >
          🥬 Veg
        </Link>

        <Link
          to="/nonveg"
          className={location.pathname === "/nonveg" ? "active" : ""}
        >
          🍗 Non-Veg
        </Link>

        <Link
          to="/aboutus"
          className={location.pathname === "/aboutus" ? "active" : ""}
        >
          ℹ️ About Us
        </Link>

        {/* Displays the total number of items in the cart */}
        <Link
          to="/cart"
          className={location.pathname === "/cart" ? "active cart-link" : "cart-link"}
        >
          🛒 Cart ({cartItems.length})
        </Link>

        <Link
          to="/register"
          className={location.pathname === "/register" ? "active" : ""}
        >
          📝 Register
        </Link>

        {/* Shows Login or Welcome and Logout based on login status */}
        {user ? (
          <>
            <span className="welcome-user">👋 Welcome {user?.email?.split("@")[0] || "User"}</span>
            <button onClick={logoutLogics}>🚪 Logout</button>
          </>
        ) : (
          <Link to="/login" className="nav-link">
            🔐 Login
          </Link>
        )}

      </nav>
    </header>
  );
}

function App() {

  // BrowserRouter enables navigation without reloading between pages
  return (
    <BrowserRouter>

      {/* Displays the common navigation bar */}
      <Navbar />

      {/* Routes connect each URL with its respective component */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<NonVeg />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
