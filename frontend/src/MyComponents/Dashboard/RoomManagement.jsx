import React from 'react';
import api from '../../api/axios';

const RoomManagement = ({ rooms, openModal, refreshData }) => {
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;
    try {
      await api.delete(`/admin/rooms/${id}`);
      refreshData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="tab-pane-custom animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="gold-text m-0">Manage Rooms</h3>
        <button className="btn-gold px-4 py-2" onClick={() => openModal('room')}>+ Add New Room</button>
      </div>
      <div className="row g-4">
        {rooms.map(r => (
          <div className="col-md-4" key={r._id}>
            <div className="card bg-dark border-secondary h-100 overflow-hidden">
              <img src={r.image} className="card-img-top" alt={r.name} style={{height:"150px", objectFit:"cover"}} />
              <div className="card-body">
                <h5 className="gold-text fw-bold">{r.name}</h5>
                <p className="small text-muted mb-3"><i className="bi bi-geo-alt me-1"></i>{r.location}</p>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-bold">${r.price}/night</span>
                  <div className="btn-group">
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => openModal('room', r)}>Edit</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r._id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        {rooms.length === 0 && <div className="col-12 text-center p-5 text-muted">No rooms found.</div>}
      </div>
    </div>
  );
};

export default RoomManagement;
