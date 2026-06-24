import React, { useState } from 'react';
import { User, Shield, Briefcase, Mail, Sparkles, Edit2, Check, Sun, Moon } from 'lucide-react';

function ProfileWidget() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Ganesh Nayak',
    role: 'React Apprentice',
    email: 'ganesh.nayak@example.com',
    bio: 'Exploring reactive states, custom hook cycles, and designing fluid micro-motion interfaces.',
    avatarColor: '#aa3bff'
  });
  const [tempProfile, setTempProfile] = useState({ ...profile });
  const [cardDarkMode, setCardDarkMode] = useState(false);

  const colors = ['#aa3bff', '#00cf8d', '#ff3b7e', '#3b82f6', '#f59e0b'];

  const handleSave = () => {
    setProfile(tempProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className={`profile-widget-card ${cardDarkMode ? 'card-dark' : 'card-light'}`}>
      {/* Card Header Actions */}
      <div className="widget-header">
        <span className="eyebrow-mono">Props & State Card</span>
        <button 
          className="theme-card-toggle" 
          onClick={() => setCardDarkMode(!cardDarkMode)}
          title="Toggle Card Theme"
        >
          {cardDarkMode ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>

      {/* Visual Avatar Section */}
      <div className="avatar-section">
        <div 
          className="profile-avatar" 
          style={{ 
            background: `radial-gradient(circle at top left, ${profile.avatarColor}, #1a1523)`,
            boxShadow: `0 8px 24px -6px ${profile.avatarColor}7a`
          }}
        >
          <User size={36} className="avatar-icon" />
          <div className="avatar-status-dot"></div>
        </div>
        
        {!isEditing ? (
          <div className="profile-details">
            <h4>{profile.name}</h4>
            <p className="profile-role">
              <Briefcase size={12} className="inline-icon" /> {profile.role}
            </p>
          </div>
        ) : (
          <div className="profile-details-inputs">
            <div className="input-group">
              <label>Name</label>
              <input 
                type="text" 
                value={tempProfile.name} 
                onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })} 
                placeholder="Name"
              />
            </div>
            <div className="input-group">
              <label>Role</label>
              <input 
                type="text" 
                value={tempProfile.role} 
                onChange={(e) => setTempProfile({ ...tempProfile, role: e.target.value })} 
                placeholder="Role"
              />
            </div>
          </div>
        )}
      </div>

      {/* Profile Biography */}
      <div className="profile-bio-section">
        {!isEditing ? (
          <>
            <p className="bio-text">"{profile.bio}"</p>
            <div className="meta-info">
              <span>
                <Mail size={12} className="inline-icon" /> {profile.email}
              </span>
            </div>
          </>
        ) : (
          <div className="profile-details-inputs block">
            <div className="input-group">
              <label>Email</label>
              <input 
                type="email" 
                value={tempProfile.email} 
                onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })} 
                placeholder="Email address"
              />
            </div>
            <div className="input-group">
              <label>Biography</label>
              <textarea 
                value={tempProfile.bio} 
                onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
                placeholder="Write a short bio..."
                rows={3}
              />
            </div>
            <div className="input-group">
              <label>Theme Accent</label>
              <div className="color-selector">
                {colors.map(color => (
                  <button 
                    key={color}
                    className={`color-dot ${tempProfile.avatarColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setTempProfile({ ...tempProfile, avatarColor: color })}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Card Action Button */}
      <div className="widget-footer-actions">
        {!isEditing ? (
          <button className="edit-btn" onClick={() => { setTempProfile({ ...profile }); setIsEditing(true); }}>
            <Edit2 size={13} /> Edit Profile
          </button>
        ) : (
          <div className="editing-actions">
            <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
            <button className="save-btn" onClick={handleSave}>
              <Check size={13} /> Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileWidget;
