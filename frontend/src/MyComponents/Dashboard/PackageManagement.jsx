import React from 'react';
import api from '../../api/axios';

const PackageManagement = ({ packages, openModal, refreshData }) => {
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this package?")) return;
    try {
      await api.delete(`/admin/packages/${id}`);
      refreshData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="tab-pane-custom animate-fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="gold-text m-0">Manage Packages</h3>
        <button className="btn-gold px-4 py-2" onClick={() => openModal('package')}>+ Add Package</button>
      </div>
      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle">
          <thead>
            <tr>
              <th>Name</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {packages.map(p => (
              <tr key={p._id}>
                <td className="gold-text fw-bold">{p.name}</td>
                <td>{p.duration}</td>
                <td>${p.price}</td>
                <td>
                  <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => openModal('package', p)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {packages.length === 0 && <div className="text-center p-5 text-muted">No packages found.</div>}
      </div>
    </div>
  );
};

export default PackageManagement;
