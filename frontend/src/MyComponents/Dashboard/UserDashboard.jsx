import React, { useContext, useEffect, useState } from 'react';
import api from '../../api/axios';
import { AuthContext } from '../../context/AuthContext';
import { Link } from 'react-router-dom';
import './Dashboard.css';

const UserDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get('/bookings/mybookings');
        setBookings(res.data);
      } catch (error) {
        console.error("Failed to fetch bookings", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleCancel = async (id) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      try {
        await api.delete(`/bookings/${id}`);
        // Refresh bookings
        setBookings(bookings.map(b => b._id === id ? { ...b, status: 'cancelled' } : b));
        alert("Booking cancelled successfully");
      } catch (err) {
        alert(err.response?.data?.message || "Error cancelling");
      }
    }
  };

  return (
    <div className="user-dashboard-wrapper py-5 mt-4">
      <div className="container mt-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 animate-fade-in">
          <div className="mb-4 mb-md-0">
             <h1 className="fw-bold mb-1 section-title-gold" style={{textShadow: "0 2px 4px rgba(0,0,0,0.5)"}}>Welcome, {user?.name}</h1>
             <p className="text-muted tracking-wide text-uppercase small" style={{letterSpacing: "2px"}}>Your Hideaway Journey</p>
          </div>
          <button className="btn-gold-outline px-4 py-2 rounded-0 fs-6 text-uppercase" onClick={logout}>Sign Out</button>
        </div>

        <div className="premium-card p-4 p-md-5 rounded-3 shadow-lg animate-slide-up" style={{borderColor: "#333"}}>
          <div className="d-flex align-items-center mb-5 border-bottom border-dark pb-3">
             <div className="icon-circle bg-gold-soft me-3 shadow-sm border border-warning" style={{borderColor:"var(--primary-gold) !important"}}><i className="bi bi-calendar3 gold-text"></i></div>
             <h3 className="m-0 fw-bold gold-text" style={{fontFamily: "var(--font-heading)"}}>Reservation History</h3>
          </div>

          {loading ? (
             <div className="p-5 text-center"><div className="spinner-border gold-text"></div></div>
          ) : bookings.length === 0 ? (
             <div className="p-5 text-center bg-dark rounded border border-secondary shadow-sm">
                <i className="bi bi-journal-x fs-1 text-secondary mb-3"></i>
                <h4 className="gold-text">No reservations found</h4>
                <p className="text-muted mb-4">You have not booked any stays with us yet.</p>
                <Link to="/rooms" className="btn-gold px-4 py-3 text-uppercase">Book Your First Stay</Link>
             </div>
          ) : (
             <div className="table-responsive">
                <table className="table table-dark table-hover m-0 align-middle">
                   <thead className="border-bottom-gold text-uppercase small text-muted">
                      <tr>
                         <th className="py-3 px-4">Suite / Room</th>
                         <th className="py-3">Check In</th>
                         <th className="py-3">Check Out</th>
                         <th className="py-3 text-center">Status</th>
                         <th className="py-3 text-end px-4">Action</th>
                      </tr>
                   </thead>
                   <tbody>
                      {bookings.map((booking) => (
                         <tr key={booking._id}>
                            <td className="py-4 px-4 border-bottom border-secondary">
                               <div className="fw-bold fs-5 text-light">{booking.room_id?.roomType || "Room Not Found"}</div>
                               <div className="gold-text small mt-1 fw-bold">${booking.total_price} Total</div>
                            </td>
                            <td className="border-bottom border-secondary">{new Date(booking.check_in).toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'})}</td>
                            <td className="border-bottom border-secondary">{new Date(booking.check_out).toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'})}</td>
                            <td className="text-center border-bottom border-secondary">
                               <span className={`status-badge ${booking.status.toLowerCase()}`}>
                                  {booking.status}
                               </span>
                            </td>
                            <td className="text-end px-4 border-bottom border-secondary">
                               {booking.status === 'confirmed' && (
                                  <button className="btn btn-sm btn-outline-danger fw-bold rounded-0 px-3" onClick={() => handleCancel(booking._id)}>Cancel Stay</button>
                               )}
                            </td>
                         </tr>
                      ))}
                   </tbody>
                </table>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
