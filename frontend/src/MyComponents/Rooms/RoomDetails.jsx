import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import './Rooms.css';

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [available, setAvailable] = useState(null);
  const [bookingLoading, setBookingLoading] = useState(false);

  useEffect(() => {
    const fetchRoomData = async () => {
      try {
        const [roomRes, availRes] = await Promise.all([
          api.get(`/rooms/${id}`),
          api.get(`/bookings/availability/${id}`)
        ]);
        setRoom(roomRes.data);
        console.log("Unavailable dates for this room:", availRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoomData();
  }, [id]);

  const checkAvailability = async () => {
    if (!checkIn || !checkOut) return;
    try {
      const res = await api.post('/bookings/check', {
        roomId: id,
        check_in: checkIn,
        check_out: checkOut
      });
      setAvailable(res.data.available);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (checkIn && checkOut) {
      checkAvailability();
    }
  }, [checkIn, checkOut]);


  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to book a reservation.");
      navigate('/login');
      return;
    }

    if (!available) {
      alert("This suite is not available for the selected dates.");
      return;
    }

    const days = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    if (days <= 0) return alert("Please select a valid date range.");

    setBookingLoading(true);
    try {
      const totalAmount = days * room.price;
      await api.post('/bookings', {
        roomId: room._id,
        check_in: checkIn,
        check_out: checkOut,
        total_price: totalAmount
      });
      alert("Reservation confirmed successfully! Thank you for choosing Hideaway.");
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed during processing.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return (
    <div className="rooms-page d-flex justify-content-center align-items-center" style={{minHeight:"100vh"}}>
      <div className="spinner-border gold-text" role="status"></div>
    </div>
  );

  if (!room) return (
    <div className="rooms-page container mt-5 pt-5 pb-5 text-center text-white">
      <h2 className="gold-text">Suite Not Found</h2>
    </div>
  );

  const nights = (checkIn && checkOut) ? Math.max((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24), 0) : 0;

  return (
    <main className="rooms-page text-white">
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-8">
            <div className="room-hero-img overflow-hidden rounded shadow-lg mb-5" style={{height: "550px", border: "1px solid #333"}}>
              <img src={room.image || 'https://via.placeholder.com/1200x800'} alt={room.name} className="w-100 h-100 object-fit-cover" />
            </div>
            
            <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4">
               <h1 className="fw-bold section-title-gold mb-3 mb-md-0">{room.name}</h1>
               <div className="room-price-badge py-2 px-4 shadow-sm" style={{position:"relative", borderRadius:"4px"}}>
                  ${room.price} <span className="small">/ NIGHT</span>
               </div>
            </div>
            
            <div className="room-meta d-flex gap-4 mb-4 border-top border-bottom py-3" style={{borderColor: "#333"}}>
               <span><i className="bi bi-geo-alt-fill gold-text me-2 fs-5"></i>{room.location}</span>
               <span><i className="bi bi-aspect-ratio gold-text me-2 fs-5"></i>Premium Layout</span>
               <span><i className="bi bi-water gold-text me-2 fs-5"></i>Ocean View</span>
            </div>

            <h4 className="fw-bold gold-text mt-5 mb-4">The Suite Experience</h4>
            <p className="lh-lg mb-5 fs-5">{room.description || `Enjoy a luxury stay at our premium ${room.name}.`}</p>
            
            <h4 className="fw-bold gold-text mb-4">Signature Amenities</h4>
            <div className="row g-3 mt-2">
              {room.amenities?.map((am, i) => (
                <div key={i} className="col-md-4 col-sm-6">
                  <div className="p-3 border rounded shadow-sm d-flex align-items-center" style={{borderColor: "#333", backgroundColor: "var(--surface-color)"}}>
                    <i className="bi bi-check2-circle gold-text me-3 fs-5"></i>{am}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="luxury-room-card sticky-top" style={{top: "100px"}}>
              <div className="card-body p-4 p-lg-5">
                <h4 className="fw-bold gold-text mb-4 text-center pb-3 border-bottom" style={{borderColor: "#333"}}>Reserve Your Stay</h4>
                <form onSubmit={handleBooking}>
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-2">Check-In</label>
                    <input 
                      type="date" 
                      required 
                      className="form-control form-control-lg bg-dark text-white border-secondary" 
                      value={checkIn} 
                      onChange={(e) => setCheckIn(e.target.value)} 
                      min={new Date().toISOString().split('T')[0]} 
                      style={{colorScheme: "dark"}}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-muted text-uppercase mb-2">Check-Out</label>
                    <input 
                      type="date" 
                      required 
                      className="form-control form-control-lg bg-dark text-white border-secondary" 
                      value={checkOut} 
                      onChange={(e) => setCheckOut(e.target.value)} 
                      min={checkIn || new Date().toISOString().split('T')[0]} 
                      style={{colorScheme: "dark"}}
                    />
                  </div>

                  {available === false && (
                    <div className="alert alert-dark border-danger text-danger py-3 small d-flex align-items-center rounded-0">
                      <i className="bi bi-exclamation-triangle-fill me-3 fs-5"></i>
                      <span>Not available for these dates. <br/>Please select different dates.</span>
                    </div>
                  )}
                  {available === true && (
                    <div className="alert alert-dark border-success text-success py-3 small d-flex align-items-center rounded-0">
                      <i className="bi bi-check-circle-fill me-3 fs-5"></i>
                      <span>Selected dates are available!</span>
                    </div>
                  )}

                  <div className="pricing-details mt-4 mb-4 bg-dark p-3 rounded border border-secondary">
                     <div className="d-flex justify-content-between mb-2 text-muted">
                        <span>${room.price} × {nights} Nights</span>
                        <span className="fw-bold text-white">${room.price * nights}</span>
                     </div>
                     <hr className="border-secondary" />
                     <div className="d-flex justify-content-between fs-5">
                        <span className="fw-bold gold-text">Total</span>
                        <span className="fw-bold text-white">${room.price * nights}</span>
                     </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={bookingLoading || available === false || nights === 0} 
                    className="btn-gold w-100 py-3 mt-2 text-center"
                    style={{border:"none"}}
                  >
                    {bookingLoading ? "PROCESSING..." : "CONFIRM RESERVATION"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default RoomDetails;
