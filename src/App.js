// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaUserPlus,
  FaUsers,
  FaInfoCircle,
  FaBars,
  FaTimes
} from "react-icons/fa";

import Home from "./components/Home";
import Registration from "./components/Registration";
import About from "./components/About";
import UserList from "./components/UserList";

// Navbar Component
function Navbar() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const getNavItem = (to, icon, label) => {
    const isActive = location.pathname === to;
    return (
      <li className="nav-item my-2">
        <Link
          className={`nav-link d-flex align-items-center gap-2 ${
            isActive ? "fw-bold text-warning" : "text-white"
          }`}
          to={to}
          onClick={() => setSidebarOpen(false)} // close sidebar after click
        >
          {icon}
          {label}
        </Link>
      </li>
    );
  };

  return (
    <>
      {/* Top Navbar */}
      <nav
        className="navbar navbar-expand-lg px-3"
        style={{
          background: "linear-gradient(90deg, #BA6E8F, #9F6496)",
        }}
      >
        <Link className="navbar-brand text-white fw-bold" to="/">
          MobileApp
        </Link>

        {/* Hamburger Button for Mobile */}
        <button
          className="btn text-white d-lg-none ms-auto"
          onClick={toggleSidebar}
        >
          <FaBars size={24} />
        </button>

        {/* Normal Menu for Large Screens */}
        <div className="collapse navbar-collapse d-none d-lg-block">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {getNavItem("/", <FaHome />, "Home")}
            {getNavItem("/registration", <FaUserPlus />, "Registration")}
            {getNavItem("/users", <FaUsers />, "User List")}
            {getNavItem("/about", <FaInfoCircle />, "About")}
          </ul>
        </div>
      </nav>

      {/* Sidebar for Mobile */}
      <div
        className={`position-fixed top-0 start-0 text-white p-3 vh-100 ${
          sidebarOpen ? "show" : "hide"
        }`}
        style={{
          width: "250px",
          transition: "transform 0.3s ease-in-out",
          transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)",
          zIndex: 1050,
          background: "linear-gradient(180deg, #BA6E8F, #9F6496)", // same gradient
        }}
      >
        {/* Close button */}
        <button
          className="btn text-white mb-3"
          onClick={toggleSidebar}
        >
          <FaTimes size={22} />
        </button>

        <ul className="navbar-nav">
          {getNavItem("/", <FaHome />, "Home")}
          {getNavItem("/registration", <FaUserPlus />, "Registration")}
          {getNavItem("/users", <FaUsers />, "User List")}
          {getNavItem("/about", <FaInfoCircle />, "About")}
        </ul>
      </div>

      {/* Overlay when sidebar open */}
      {sidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          onClick={toggleSidebar}
          style={{ zIndex: 1040 }}
        ></div>
      )}
    </>
  );
}

// Main App
function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

export default App;
