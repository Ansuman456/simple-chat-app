import React from 'react';
import './Sidebar.css';

const Sidebar = ({ onLogout }) => {
  const users = [
    { id: 1, name: "John Doe", lastSeen: "10:00 AM" },
    { id: 2, name: "Jane Smith", lastSeen: "9:45 AM" },
    { id: 3, name: "Mike Johnson", lastSeen: "9:30 AM" },
    { id: 4, name: "Sarah Wilson", lastSeen: "Yesterday" },
    { id: 5, name: "Alex Brown", lastSeen: "Yesterday" }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="user-profile">
          <div className="profile-avatar">
            <span>YU</span>
          </div>
          <div className="profile-info">
            <h3>Your Username</h3>
            <span>Online</span>
          </div>
        </div>
        <div className="header-actions">
          <button className="action-btn">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.2zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2 4.6-4.6 4.6z"/>
            </svg>
          </button>
          <button className="action-btn">
            <svg viewBox="0 0 24 24" width="24" height="24">
              <path fill="currentColor" d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="sidebar-search">
        <div className="search-container">
          <svg viewBox="0 0 24 24" width="20" height="20" className="search-icon">
            <path fill="currentColor" d="M15.9 14.3H15l-.3-.3c1-1.1 1.6-2.7 1.6-4.3 0-3.7-3-6.7-6.7-6.7S3 6 3 9.7s3 6.7 6.7 6.7c1.6 0 3.2-.6 4.3-1.6l.3.3v.8l5.1 5.1 1.5-1.5-5-5.2zm-6.2 0c-2.6 0-4.6-2.1-4.6-4.6s2.1-4.6 4.6-4.6 4.6 2.1 4.6 4.6-2 4.6-4.6 4.6z"/>
          </svg>
          <input
            type="text"
            placeholder="Search or start new chat"
            className="search-input"
            disabled
          />
        </div>
      </div>
      
      <div className="sidebar-chats">
        <div className="chat-list">
          {users.map(user => (
            <div key={user.id} className="chat-item">
              <div className="chat-avatar">
                <span>{user.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <div className="chat-info">
                <h4>{user.name}</h4>
                <p>Last seen {user.lastSeen}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="sidebar-footer">
        <button className="logout-btn" onClick={onLogout}>
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path fill="currentColor" d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
          </svg>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;