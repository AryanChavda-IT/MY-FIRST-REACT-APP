import React, { useEffect, useState } from 'react';
import api from '../../api/axios';

const BookingsManagement = ({ rooms = [] }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState("");

  // Block Modal State
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [blockData, setBlockData] = useState({ roomId: '', check_in: '', check_out: '' });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/bookings');
      setBookings(res.data);
    } catch (err) {
      console.error("Fetch bookings error", err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/admin/bookings/${id}/status`, { status });
      fetchBookings(); // Refresh list
    } catch (err) {
      alert("Status update failed");
    }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await api.delete(`/admin/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      alert("Delete failed");
    }
  };

  const handleBlockSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/admin/bookings/block', blockData);
      setShowBlockModal(false);
      fetchBookings();
      alert("Dates blocked successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Block failed");
    }
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.user_id?.name?.toLowerCase().includes(search.toLowerCase()) || 
                          b.room_id?.name?.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'all' || b.status === filter;
    return matchesSearch && matchesFilter;
  });

  if (loading) return <div className="text-center py-5"><div className="spinner-border gold-text"></div></div>;

  return (
    <div className="tab-pane-custom animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="gold-text m-0">Bookings Management</h3>
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-warning small me-2" onClick={() => setShowBlockModal(true)}>
            <i className="bi bi-calendar-x me-1"></i> Block Dates
          </button>
          <select className="admin-input py-1 px-3" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
            <option value="blocked">Blocked</option>
          </select>
          <input 
            type="text" 
            placeholder="Search guest or room..." 
            className="admin-input py-1 px-3" 
            style={{width:"250px"}} 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
          />
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle">
          <thead className="border-bottom-dark">
            <tr>
              <th>Guest</th>
              <th>Room</th>
              <th>Dates</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.map(b => (
              <tr key={b._id}>
                <td>{b.user_id?.name || 'ADMIN (Blocked)'}<br/><span className="small text-muted">{b.user_id?.email || '-'}</span></td>
                <td>{b.room_id?.name}</td>
                <td>{new Date(b.check_in).toLocaleDateString()} - {new Date(b.check_out).toLocaleDateString()}</td>
                <td><span className={`status-badge ${b.status}`}>{b.status}</span></td>
                <td>
                  <div className="dropdown">
                    <button className="btn btn-sm btn-outline-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                      Manage
                    </button>
                    <ul className="dropdown-menu dropdown-menu-dark">
                      <li><button className="dropdown-item" onClick={() => updateStatus(b._id, 'pending')}>Pending</button></li>
                      <li><button className="dropdown-item" onClick={() => updateStatus(b._id, 'confirmed')}>Confirm</button></li>
                      <li><button className="dropdown-item" onClick={() => updateStatus(b._id, 'cancelled')}>Cancel</button></li>
                      <li><button className="dropdown-item" onClick={() => updateStatus(b._id, 'blocked')}>Room Blocked</button></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li><button className="dropdown-item text-danger" onClick={() => deleteBooking(b._id)}>Delete</button></li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredBookings.length === 0 && <div className="text-center p-5 text-muted">No bookings found.</div>}
      </div>

      {/* MODAL - BLOCK DATES */}
      {showBlockModal && (
         <div className="modal show d-block animate-fade-in" style={{backgroundColor: "rgba(0,0,0,0.8)", backdropFilter: "blur(5px)", zIndex: 1050}}>
            <div className="modal-dialog modal-dialog-centered">
               <div className="modal-content luxury-modal-content">
                  <div className="modal-header luxury-modal-header">
                     <h5 className="gold-text m-0 fw-bold">Block Room Dates</h5>
                     <button type="button" className="btn-close btn-close-white" onClick={() => setShowBlockModal(false)}></button>
                  </div>
                  <form onSubmit={handleBlockSubmit}>
                    <div className="modal-body p-4 text-white">
                        <div className="row g-3">
                           <div className="col-12">
                              <label className="luxury-label">Select Room</label>
                              <select className="form-control admin-input" required value={blockData.roomId} onChange={(e) => setBlockData({...blockData, roomId: e.target.value})}>
                                 <option value="">Select a Room</option>
                                 {rooms.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
                              </select>
                           </div>
                           <div className="col-md-6">
                              <label className="luxury-label">Check-In</label>
                              <input type="date" className="form-control admin-input" required value={blockData.check_in} onChange={(e) => setBlockData({...blockData, check_in: e.target.value})} />
                           </div>
                           <div className="col-md-6">
                              <label className="luxury-label">Check-Out</label>
                              <input type="date" className="form-control admin-input" required value={blockData.check_out} onChange={(e) => setBlockData({...blockData, check_out: e.target.value})} />
                           </div>
                        </div>
                    </div>
                    <div className="modal-footer border-0 p-4 pt-0">
                        <button type="button" className="btn btn-outline-secondary py-2 px-4 rounded-pill" onClick={() => setShowBlockModal(false)}>Cancel</button>
                        <button type="submit" className="btn btn-warning py-2 px-5 rounded-pill fw-bold">BLOCK DATES</button>
                    </div>
                  </form>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};


export default BookingsManagement;
