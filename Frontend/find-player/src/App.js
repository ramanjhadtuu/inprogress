import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Main from "./components/routes/Main";
import FAQ from "./components/Faq";
import Contact from "./components/ContactUs";
import CreateEvent from "./components/routes/CreateMap";
import UserMap from "./components/routes/UserMap";
import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/admin/create-event" element={<CreateEvent />} />
        <Route path="/user" element={<UserMap />} />
      </Routes>

      <FAQ />
      <Contact />
    </Router>
  );
}

export default App;
