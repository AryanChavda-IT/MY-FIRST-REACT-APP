import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import './AdminDashboard.css';

// Modular Components
import StatsOverview from './StatsOverview';
import BookingsManagement from './BookingsManagement';
import UserManagement from './UserManagement';
import RoomManagement from './RoomManagement';
import PackageManagement from './PackageManagement';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State for Rooms/Packages
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('room'); 
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [s, u, r, p] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/rooms'),
        api.get('/admin/packages')
      ]);
      setStats(s.data);
      setUsers(u.data);
      setRooms(r.data);
      setPackages(p.data);
    } catch (err) {
      console.error("Fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  /* ================= MODAL HANDLERS ================= */

  const openModal = (type, data = null) => {
    setModalType(type);
    if (data) {
      setEditingId(data._id);
      setFormData(data);
    } else {
      setEditingId(null);
      setFormData(type === 'room' ? { name: '', price: '', location: '', amenities: '', image: '' } : { name: '', duration: '', price: '', description: '', includes: '', image: '' });
    }
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSend = { ...formData };
      if (typeof dataToSend.amenities === 'string') {
        dataToSend.amenities = dataToSend.amenities.split(',').map(s => s.trim()).filter(s => s !== "");
      }
      if (typeof dataToSend.includes === 'string') {
        dataToSend.includes = dataToSend.includes.split(',').map(s => s.trim()).filter(s => s !== "");
      }

      if (editingId) {
        await api.put(`/admin/${modalType}s/${editingId}`, dataToSend);
      } else {
        await api.post(`/admin/${modalType}s`, dataToSend);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <div className="admin-wrapper d-flex justify-content-center align-items-center" style={{minHeight:"100vh"}}><div className="spinner-border gold-text"></div></div>;

  return (
    <div className="admin-wrapper py-5">
      <div className="container-fluid px-lg-5 mt-5">
        
        <header className="admin-header d-flex justify-content-between align-items-center mb-5 p-4 rounded bg-dark border-secondary">
           <h1 className="m-0 fw-bold gold-text">Admin <span className="text-white">Panel</span></h1>
           <div className="d-flex align-items-center gap-3">
              <span className="text-muted small">Logged in as {user?.name || 'Admin'}</span>
              <button onClick={() => navigate('/')} className="btn-gold px-3 py-1 small rounded-pill" style={{fontSize:"0.8rem"}}>Exit Dashboard</button>
           </div>
        </header>

        <div className="row g-4">
           {/* SIDEBAR */}
           <div className="col-lg-2">
              <aside className="admin-sidebar p-3 rounded bg-dark border-secondary h-100">
                 <nav className="nav flex-column gap-2">
                    <button className={`nav-link-custom ${activeTab === 'stats' ? 'active' : ''}`} onClick={() => setActiveTab('stats')}><i className="bi bi-grid-fill me-2"></i>Dashboard</button>
                    <button className={`nav-link-custom ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}><i className="bi bi-calendar-check-fill me-2"></i>Bookings</button>
                    <button className={`nav-link-custom ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}><i className="bi bi-people-fill me-2"></i>Users</button>
                    <button className={`nav-link-custom ${activeTab === 'rooms' ? 'active' : ''}`} onClick={() => setActiveTab('rooms')}><i className="bi bi-door-open-fill me-2"></i>Rooms</button>
                    <button className={`nav-link-custom ${activeTab === 'packages' ? 'active' : ''}`} onClick={() => setActiveTab('packages')}><i className="bi bi-gift-fill me-2"></i>Packages</button>
                 </nav>
              </aside>
           </div>

           {/* MAIN CONTENT AREA */}
           <div className="col-lg-10">
              <main className="admin-main p-4 rounded bg-dark text-white border-secondary min-vh-75">
                 
                 {activeTab === 'stats' && <StatsOverview stats={stats} />}

                 {activeTab === 'bookings' && <BookingsManagement rooms={rooms} />}

                 {activeTab === 'users' && <UserManagement users={users} refreshData={fetchData} />}

                 {activeTab === 'rooms' && <RoomManagement rooms={rooms} openModal={openModal} refreshData={fetchData} />}

                 {activeTab === 'packages' && <PackageManagement packages={packages} openModal={openModal} refreshData={fetchData} />}

              </main>
           </div>
        </div>
      </div>

      {/* MODAL - SHARED FOR ROOMS/PACKAGES */}
      {showModal && (
         <div className="modal show d-block" style={{backgroundColor: "rgba(0,0,0,0.8)", backdropFilter: "blur(5px)"}}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
               <div className="modal-content luxury-modal-content">
                  <div className="modal-header luxury-modal-header">
                     <h5 className="gold-text m-0 fw-bold">{editingId ? 'Edit' : 'Add New'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}</h5>
                     <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                  </div>
                  <form onSubmit={handleFormSubmit}>
                    <div className="modal-body p-4">
                        <div className="row g-3">
                           <div className="col-md-6">
                              <label className="luxury-label">Name</label>
                              <input type="text" className="form-control admin-input" required value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} />
                           </div>
                           <div className="col-md-6">
                              <label className="luxury-label">Price ($)</label>
                              <input type="number" className="form-control admin-input" required value={formData.price || ''} onChange={(e) => setFormData({...formData, price: e.target.value})} />
                           </div>
                           
                           {modalType === 'room' ? (
                              <>
                                 <div className="col-md-6">
                                    <label className="luxury-label">Location</label>
                                    <input type="text" className="form-control admin-input" value={formData.location || ''} onChange={(e) => setFormData({...formData, location: e.target.value})} />
                                 </div>
                                 <div className="col-md-6">
                                    <label className="luxury-label">Amenities (Comma separated)</label>
                                    <input type="text" className="form-control admin-input" value={formData.amenities || ''} onChange={(e) => setFormData({...formData, amenities: e.target.value})} />
                                 </div>
                              </>
                           ) : (
                              <>
                                 <div className="col-md-6">
                                    <label className="luxury-label">Duration</label>
                                    <input type="text" className="form-control admin-input" value={formData.duration || ''} onChange={(e) => setFormData({...formData, duration: e.target.value})} />
                                 </div>
                                 <div className="col-md-6">
                                    <label className="luxury-label">Includes (Comma separated)</label>
                                    <input type="text" className="form-control admin-input" value={formData.includes || ''} onChange={(e) => setFormData({...formData, includes: e.target.value})} />
                                 </div>
                                 <div className="col-12">
                                    <label className="luxury-label">Description</label>
                                    <textarea className="form-control admin-input" rows="3" value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
                                 </div>
                              </>
                           )}
                           <div className="col-12">
                              <label className="luxury-label">Image URL</label>
                              <input type="text" className="form-control admin-input" value={formData.image || ''} onChange={(e) => setFormData({...formData, image: e.target.value})} />
                           </div>
                        </div>
                    </div>
                    <div className="modal-footer border-0 p-4 pt-0">
                        <button type="button" className="btn btn-outline-secondary py-2 px-4 rounded-0" onClick={() => setShowModal(false)}>Cancel</button>
                        <button type="submit" className="btn-gold py-2 px-5">SAVE CHANGES</button>
                    </div>
                  </form>
               </div>
            </div>
         </div>
      )}
    </div>
  );
};

export default AdminDashboard;
