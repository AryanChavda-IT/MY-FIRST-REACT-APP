import React, { useState } from 'react';
import api from '../../api/axios';

const UserManagement = ({ users, refreshData }) => {
  const [search, setSearch] = useState("");

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      refreshData();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) || 
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="tab-pane-custom animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="gold-text m-0">Registered Users</h3>
        <input 
          type="text" 
          placeholder="Search name or email..." 
          className="admin-input py-1 px-3" 
          style={{width:"250px"}} 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
        />
      </div>
      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td><span className="badge bg-secondary text-uppercase" style={{fontSize:"0.6rem"}}>{u.role}</span></td>
                <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" disabled={u.role==='admin'} onClick={() => handleDelete(u._id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredUsers.length === 0 && <div className="text-center p-5 text-muted">No users found.</div>}
      </div>
    </div>
  );
};

export default UserManagement;
