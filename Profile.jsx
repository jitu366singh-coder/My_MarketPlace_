import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./profile.css";

const Profile = () => {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("profile");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  // Demo profile data
  const [user, setUser] = useState({
    fullName: "John Doe",
    email: "john@example.com",
    phone: "+91 9876543210",
    gender: "Male",
    dateOfBirth: "2002-05-15",
    address: "Agra, Uttar Pradesh",
    pincode: "282001",
  });

  const [formData, setFormData] = useState(user);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setFormData(user);
    setIsEditing(true);
    setMessage("");
  };

  const handleCancel = () => {
    setFormData(user);
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setMessage("Please enter your name and email.");
      return;
    }

    setUser(formData);
    setIsEditing(false);
    setMessage("Profile updated successfully!");
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      // Connect this to your authentication system later.
      navigate("/login");
    }
  };

  const menuItems = [
    { id: "profile", label: "Personal Information", icon: "👤" },
    { id: "addresses", label: "My Addresses", icon: "📍" },
    { id: "orders", label: "My Orders", icon: "📦" },
  ];

  return (
    <div className="profile-page">
      <div className="profile-heading">
        <h1>My Account</h1>
        <p className="profile-subtitle">
          Manage your personal information and shopping preferences.
        </p>
      </div>

      <div className="profile-container">
        {/* Sidebar */}
        <aside className="profile-sidebar">
          <div className="profile-avatar-section">
            <div className="profile-avatar">
              {user.fullName.charAt(0).toUpperCase()}
            </div>

            <h3 className="profile-user-name">{user.fullName}</h3>
            <p className="profile-user-email">{user.email}</p>
          </div>

          <nav className="profile-menu">
            {menuItems.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`profile-menu-item ${
                  activeTab === item.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsEditing(false);
                  setMessage("");
                }}
              >
                <span>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="profile-logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </aside>

        {/* Main Content */}
        <main className="profile-content">
          {activeTab === "profile" && (
            <section className="profile-card">
              <div className="profile-card-header">
                <div>
                  <h2 className="profile-card-title">
                    Personal Information
                  </h2>
                  <p>View and update your account details.</p>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    className="profile-edit-btn"
                    onClick={handleEdit}
                  >
                    ✏️ Edit Profile
                  </button>
                )}
              </div>

              {message && (
                <p className="profile-success" role="status">
                  {message}
                </p>
              )}

              {isEditing ? (
                <form className="profile-form" onSubmit={handleSave}>
                  <div className="profile-form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>
                    </select>
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <input
                      id="dateOfBirth"
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="address">Address</label>
                    <textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>

                  <div className="profile-form-group">
                    <label htmlFor="pincode">PIN Code</label>
                    <input
                      id="pincode"
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-form-actions">
                    <button type="submit" className="profile-save-btn">
                      Save Changes
                    </button>

                    <button
                      type="button"
                      className="profile-cancel-btn"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info-grid">
                  <div className="profile-info-item">
                    <span className="profile-info-label">Full Name</span>
                    <strong className="profile-info-value">
                      {user.fullName}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">Email Address</span>
                    <strong className="profile-info-value">
                      {user.email}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">Phone Number</span>
                    <strong className="profile-info-value">
                      {user.phone}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">Gender</span>
                    <strong className="profile-info-value">
                      {user.gender}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">Date of Birth</span>
                    <strong className="profile-info-value">
                      {user.dateOfBirth}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">Address</span>
                    <strong className="profile-info-value">
                      {user.address}
                    </strong>
                  </div>

                  <div className="profile-info-item">
                    <span className="profile-info-label">PIN Code</span>
                    <strong className="profile-info-value">
                      {user.pincode}
                    </strong>
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === "addresses" && (
            <section className="profile-card">
              <div className="profile-card-header">
                <h2 className="profile-card-title">My Addresses</h2>
              </div>

              <div className="profile-address-list">
                <div className="profile-address-card">
                  <h3>🏠 Home Address</h3>
                  <p>{user.fullName}</p>
                  <p>{user.address}</p>
                  <p>PIN Code: {user.pincode}</p>
                  <p>{user.phone}</p>
                </div>
              </div>
            </section>
          )}

          {activeTab === "orders" && (
            <section className="profile-card">
              <div className="profile-card-header">
                <h2 className="profile-card-title">My Orders</h2>
              </div>

              <p>View your purchases and track your deliveries.</p>

              <button
                type="button"
                className="profile-save-btn"
                onClick={() => navigate("/orders")}
              >
                View My Orders
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;