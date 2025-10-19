import React from 'react';
import { Users, Plus, Shield } from 'lucide-react';

const UserManagement: React.FC = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title">User Management</h1>
        <p className="page-subtitle">Manage system users and permissions (Admin Only)</p>
      </div>

      <div className="content-grid">
        <div className="content-card">
          <div className="card-header">
            <Users className="card-icon" />
            <h2 className="card-title">System Users</h2>
          </div>
          <div className="card-content">
            <p>View and manage all system users, their roles and permissions.</p>
            <button className="action-btn primary">
              <Plus size={20} />
              Add New User
            </button>
          </div>
        </div>

        <div className="content-card">
          <div className="card-header">
            <Shield className="card-icon" />
            <h2 className="card-title">Role Management</h2>
          </div>
          <div className="card-content">
            <p>Configure user roles and access permissions.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
