import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import './Rooms.css';

const RoomList = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await api.get('/rooms');
        setRooms(res.data);
      } catch (err) {
        console.error("Failed to fetch rooms", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  return (
    <main className="rooms-page">
      <section className="rooms-hero text-center text-white py-5">
        <div className="container">
          <h1 className="display-4 fw-bold section-title-gold mb-3">Exceptional <em>Stays</em></h1>
          <p className="lead opacity-90 max-w-700 mx-auto">Discover our collection of opulent suites designed for ultimate comfort.</p>
        </div>
      </section>

      <section className="rooms-list-section py-5">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border gold-text" role="status"></div>
            </div>
          ) : rooms.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <h3 className="gold-text">No accommodations found</h3>
              <p>Please check back later.</p>
            </div>
          ) : (
            <div className="row g-5">
              {rooms.map((room) => (
                <div key={room._id} className="col-lg-6">
                  <div className="luxury-room-card h-100 d-flex flex-column shadow-lg">
                    <div className="room-img-container">
                      <img 
                        src={room.image || 'https://via.placeholder.com/800x500?text=Hideaway+Resort'} 
                        className="img-fluid w-100 object-fit-cover" 
                        alt={room.name} 
                        style={{height:"300px"}}
                      />
                      <div className="room-price-badge">
                        ${room.price} <span>/ NIGHT</span>
                      </div>
                    </div>
                    <div className="room-card-body d-flex flex-column flex-grow-1 p-4">
                      <h3 className="fw-bold gold-text mb-3">{room.name}</h3>
                      <p className="text-muted small mb-4">
                        Experience luxury at its best in our {room.name} located in {room.location}.
                      </p>
                      
                      <div className="room-meta mb-4">
                        {room.amenities?.slice(0, 3).map((am, i) => (
                          <span key={i} className="me-3"><i className="bi bi-star-fill gold-text me-1"></i> {am}</span>
                        ))}
                      </div>

                      <div className="d-flex align-items-center justify-content-between mt-auto">
                        <Link to={`/rooms/${room._id}`} className="read-more-link gold-text text-uppercase fw-bold text-decoration-none">
                          View Details <i className="bi bi-arrow-right ms-1"></i>
                        </Link>
                        <Link to={`/rooms/${room._id}`} className="btn-gold">BOOK NOW</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default RoomList;
