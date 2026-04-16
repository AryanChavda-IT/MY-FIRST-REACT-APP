import React from "react";
import MyBookings from "./MyBookings";
import "./Dashboard.css";

const Dashboard = () => {
  return (
    <div id="user-dashboard-wrapper">
      <div className="container py-5 mt-5">
        <div className="row">
          <div className="col-12">
            <header className="dashboard-header mb-5 p-4 rounded bg-dark border-secondary">
              <h1 className="gold-text m-0 fw-bold">My Account</h1>
              <p className="text-muted small mb-0">Manage your bookings and profile</p>
            </header>
          </div>
        </div>
        
        <div className="row">
          <div className="col-12">
            <MyBookings />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
