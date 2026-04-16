import React, { useEffect, useState } from "react";
import api from "../../api/axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/bookings/my-bookings");
      setBookings(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await api.put(`/bookings/cancel/${id}`);
      alert("Booking cancelled successfully");
      fetchMyBookings(); // Refresh the list
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel booking");
    }
  };

  if (loading) return <div className="text-center py-5"><div className="spinner-border gold-text"></div></div>;

  return (
    <div className="my-bookings-container">
      <h3 className="gold-text mb-4 fw-bold">My Bookings</h3>
      
      {error && <div className="alert alert-danger bg-dark text-danger border-danger">{error}</div>}
      
      {bookings.length === 0 ? (
        <div className="p-5 text-center bg-dark rounded border-secondary">
           <p className="text-muted mb-0">You have no bookings yet.</p>
        </div>
      ) : (
        <div className="row g-4">
          {bookings.map((booking) => (
            <div className="col-lg-6" key={booking._id}>
              <div className="booking-card p-4 rounded bg-dark border-secondary h-100">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="gold-text fw-bold mb-1">{booking.room_id?.name || "Room details unavailable"}</h5>
                    <p className="text-muted small mb-0">Total Price: <span className="text-white">${booking.total_price}</span></p>
                  </div>
                  <span className={`status-badge ${booking.status}`}>
                    {booking.status}
                  </span>
                </div>
                
                <div className="row mb-4">
                  <div className="col-6">
                    <p className="small text-secondary mb-1">Check-In</p>
                    <p className="mb-0 small">{new Date(booking.check_in).toLocaleDateString()}</p>
                  </div>
                  <div className="col-6 text-end">
                    <p className="small text-secondary mb-1">Check-Out</p>
                    <p className="mb-0 small">{new Date(booking.check_out).toLocaleDateString()}</p>
                  </div>
                </div>

                {booking.status !== "cancelled" && (
                   <button 
                     onClick={() => cancelBooking(booking._id)} 
                     className="btn-outline-gold w-100 py-2 small"
                   >
                     Cancel Booking
                   </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
