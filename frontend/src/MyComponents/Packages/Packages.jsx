import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import "./Packages.css";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const { data } = await api.get("/packages");
        setPackages(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch packages error:", err);
        setError("Failed to fetch packages. Please try again later.");
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  if (loading) {
    return (
      <div className="container page-section text-center py-5">
        <div className="spinner-border gold-text" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <h3 className="mt-3 gold-text">Loading Luxury Packages...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container page-section text-center py-5">
        <h3 className="text-danger">{error}</h3>
        <button className="btn btn-gold mt-3" onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="container page-section text-center">
      <h1 className="mb-2">Our <em>Packages</em></h1>
      <p className="text-muted mb-5">Choose the best offers for your dream vacation.</p>

      <div className="row g-4">
        {packages.length === 0 ? (
          <div className="col-12 py-5">
            <h4 className="text-muted">No packages available at the moment. Check back soon!</h4>
          </div>
        ) : (
          packages.map((pkg) => (
            <div key={pkg._id} className="col-md-6 col-lg-4">
              <div className="card package-card h-100">
                <div className="package-image-wrapper">
                  {pkg.image ? (
                    <img src={pkg.image} className="card-img-top" alt={pkg.name} />
                  ) : (
                    <div className="placeholder-image">
                      <i className="fas fa-box-open fa-3x gold-text"></i>
                    </div>
                  )}
                  <div className="package-badge">{pkg.duration}</div>
                </div>
                <div className="card-body d-flex flex-column">
                  <h4 className="card-title gold-text mb-2">{pkg.name}</h4>
                  <p className="card-text text-soft small mb-4 flex-grow-1">
                    {pkg.description}
                  </p>
                  
                  {pkg.includes && pkg.includes.length > 0 && (
                    <div className="package-includes mb-4">
                      {pkg.includes.slice(0, 3).map((item, idx) => (
                        <span key={idx} className="include-tag">{item}</span>
                      ))}
                      {pkg.includes.length > 3 && <span className="include-tag">+{pkg.includes.length - 3} more</span>}
                    </div>
                  )}

                  <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top-dark">
                    <div className="price-tag">
                      <span className="currency">$</span>
                      <span className="amount">{pkg.price}</span>
                    </div>
                    <button className="btn-gold-outline px-3 py-1">View Details</button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Packages;

