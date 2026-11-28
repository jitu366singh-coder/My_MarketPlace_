import React, { useState } from "react";

const UserDetail = ({
  user = {},
  onUpdate,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user.fullName || "John Doe",
    email: user.email || "john@example.com",
    phone: user.phone || "+91 9876543210",
    gender: user.gender || "Not specified",
    dateOfBirth: user.dateOfBirth || "",
    address: user.address || "Agra, Uttar Pradesh",
    pincode: user.pincode || "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }

    if (onUpdate) {
      onUpdate(formData);
    }

    setMessage("Your details have been updated successfully!");
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      fullName: user.fullName || "John Doe",
      email: user.email || "john@example.com",
      phone: user.phone || "+91 9876543210",
      gender: user.gender || "Not specified",
      dateOfBirth: user.dateOfBirth || "",
      address: user.address || "Agra, Uttar Pradesh",
      pincode: user.pincode || "",
    });

    setIsEditing(false);
    setMessage("");
  };

  return (
    <section className="profile-card user-detail-card">

      <div className="profile-card-header">
        <div>
          <h2 className="profile-card-title">
            Personal Information
          </h2>

          <p>Manage your personal account details.</p>
        </div>

        {!isEditing && (
          <button
            type="button"
            className="profile-edit-btn"
            onClick={() => {
              setMessage("");
              setIsEditing(true);
            }}
          >
            ✏️ Edit Details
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
            <label htmlFor="user-fullName">Full Name</label>
            <input
              id="user-fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-email">Email Address</label>
            <input
              id="user-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-phone">Phone Number</label>
            <input
              id="user-phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-gender">Gender</label>
            <select
              id="user-gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Not specified">Not specified</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="Prefer not to say">
                Prefer not to say
              </option>
            </select>
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-dateOfBirth">Date of Birth</label>
            <input
              id="user-dateOfBirth"
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-address">Address</label>
            <textarea
              id="user-address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="user-pincode">PIN Code</label>
            <input
              id="user-pincode"
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
            />
          </div>

          <div className="profile-form-actions">
            <button
              type="submit"
              className="profile-save-btn"
            >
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
              {formData.fullName}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">Email Address</span>
            <strong className="profile-info-value">
              {formData.email}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">Phone Number</span>
            <strong className="profile-info-value">
              {formData.phone}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">Gender</span>
            <strong className="profile-info-value">
              {formData.gender}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">Date of Birth</span>
            <strong className="profile-info-value">
              {formData.dateOfBirth || "Not provided"}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">Address</span>
            <strong className="profile-info-value">
              {formData.address}
            </strong>
          </div>

          <div className="profile-info-item">
            <span className="profile-info-label">PIN Code</span>
            <strong className="profile-info-value">
              {formData.pincode || "Not provided"}
            </strong>
          </div>

        </div>
      )}
    </section>
  );
};

export default UserDetail;