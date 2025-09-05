import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Booking from "./pages/Booking";
import Upload from "./pages/Upload";
import Profile from "./pages/Profile";


function App() {
  return (
    <>
    <Router>
   

        <Routes>
           <Route path="/" element={<Dashboard />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/profile" element={<Profile />} />
          </Routes>
     
    </Router>

    </>
  );
}

export default App;
