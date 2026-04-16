// import './App.css';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import 'bootstrap/dist/js/bootstrap.bundle.min';
// import Home from './MyComponents/Home/Home';
// import 'bootstrap/dist/js/bootstrap.bundle.min';




// function App() {
//   return (
//     <Home/>
//   );
// }

// export default App;


import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./MyComponents/Navbar/Navbar";
import Home from "./MyComponents/Home/Home";
import Gallery from "./MyComponents/Gallery/Gallery";
import Amenities from "./MyComponents/Amenities/Amenities";
import Packages from "./MyComponents/Packages/Packages";
import Signin from "./MyComponents/Login/Signin";
import Signup from "./MyComponents/Login/Signup";
import RoomList from "./MyComponents/Rooms/RoomList";
import RoomDetails from "./MyComponents/Rooms/RoomDetails";
import AdminDashboard from "./MyComponents/Dashboard/AdminDashboard";
import Dashboard from "./MyComponents/Dashboard/Dashboard";

const App = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/login" element={<Signin />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/rooms" element={<RoomList />} />
        <Route path="/rooms/:id" element={<RoomDetails />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Signin />} />

      </Routes>
    </Router>
  );
};


export default App;
