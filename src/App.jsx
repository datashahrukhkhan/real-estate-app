import React from "react";
import { Routes, Route } from "react-router-dom";

import AnnouncementBar from "./components/Home/AnnouncementBar/AnnouncementBar.jsx";
import Navbar from "./components/Navbar/Navbar.jsx";
import Login from "./components/Login/Login.jsx";
import Register from './components/Register/Register.jsx'

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Properties from "./pages/Properties.jsx";

import Footer from "./components/Footer/Footer.jsx";


function App() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {/* <Hero /> */}

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home />
              {/* <SearchSection /> */}
            </>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/properties" element={<Properties />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

          <Footer />
    </>
  );
}

export default App;