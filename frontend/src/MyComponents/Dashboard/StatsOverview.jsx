import React from 'react';

const StatsOverview = ({ stats }) => {
  return (
    <div className="tab-pane-custom animate-fade-in">
      <h3 className="mb-4 gold-text">Overview</h3>
      <div className="row g-4">
        <div className="col-md-3">
          <div className="stat-card border border-secondary p-4 rounded bg-dark">
            <p className="text-secondary small text-uppercase mb-1">Users</p>
            <h1 className="m-0 gold-text">{stats?.users || 0}</h1>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card border border-secondary p-4 rounded bg-dark">
            <p className="text-secondary small text-uppercase mb-1">Bookings</p>
            <h1 className="m-0 gold-text">{stats?.bookings || 0}</h1>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card border border-secondary p-4 rounded bg-dark">
            <p className="text-secondary small text-uppercase mb-1">Total Rooms</p>
            <h1 className="m-0 gold-text">{stats?.rooms || 0}</h1>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card border border-secondary p-4 rounded bg-dark">
            <p className="text-secondary small text-uppercase mb-1">Packages</p>
            <h1 className="m-0 gold-text">{stats?.packages || 0}</h1>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card border border-secondary p-4 rounded bg-dark">
            <p className="text-secondary small text-uppercase mb-1">Earnings</p>
            <h1 className="m-0 gold-text d-flex align-items-center"><span className="fs-5 me-1">$</span>{stats?.earnings || 0}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;
