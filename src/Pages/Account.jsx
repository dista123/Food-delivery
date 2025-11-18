import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/account.css";
import { FaCheck, FaTimes, FaPencilAlt } from "react-icons/fa";
import Helmet from "../components/Helmet/Helmet";
import CommonSection from "../components/UI/common-section/CommonSection";

const Account = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [profileData, setProfileData] = useState({
    name: "distalayra",
    dateOfBirth: "December 10, 2007",
    gender: "Female",
    email: "wade.armstrong@gmail.com",
    username: "dstlyarsahra",
    password: "••••••••",
  });

  const [editMode, setEditMode] = useState({
    name: false,
    dateOfBirth: false,
    gender: false,
    email: false,
    username: false,
    password: false,
  });

  const [tempData, setTempData] = useState(profileData);
  const [profileImage, setProfileImage] = useState("https://via.placeholder.com/100");

  useEffect(() => {
    const loggedInEmail = localStorage.getItem("userEmail");
    if (loggedInEmail) {
      setProfileData((prevData) => ({
        ...prevData,
        email: loggedInEmail,
      }));
    }
  }, []);

  const handleEdit = (field) => {
    setEditMode({ ...editMode, [field]: true });
    setTempData({ ...tempData, [field]: profileData[field] });
  };

  const handleCancel = (field) => {
    setEditMode({ ...editMode, [field]: false });
  };

  const handleSave = (field) => {
    setProfileData({ ...profileData, [field]: tempData[field] });
    setEditMode({ ...editMode, [field]: false });
    alert(`Data ${field} berhasil diubah menjadi: ${tempData[field]}`);
  };

  const handleChange = (e, field) => {
    setTempData({ ...tempData, [field]: e.target.value });
  };

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImageURL = URL.createObjectURL(file);
      setProfileImage(newImageURL);
    }
  };

  const renderField = (field, label, type = "text") => (
    <div className="info-item">
      <span>{label}</span>
      <div className="info-details">
        {editMode[field] ? (
          <>
            <input
              type={type}
              value={tempData[field]}
              onChange={(e) => handleChange(e, field)}
              className="editable-input"
            />
            <FaCheck
              className="action-icon save-icon"
              onClick={() => handleSave(field)}
            />
            <FaTimes
              className="action-icon cancel-icon"
              onClick={() => handleCancel(field)}
            />
          </>
        ) : (
          <>
            <p>{profileData[field]}</p>
            <FaPencilAlt
              className="action-icon edit-icon"
              onClick={() => handleEdit(field)}
            />
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      <Helmet title="Account" />
      <CommonSection title="Account" />
      <div className="account-settings-page simplified">
        <div className="account-settings-card">
          <button className="logout-button" onClick={handleLogout}>
            Logout
          </button>
          <main className="settings-content">
            <h1>Account Settings</h1>
            <section className="info-section">
              <h3>Basic info</h3>
              <div className="profile-picture">
                <img
                  src={profileImage}
                  alt="Profile"
                  className="profile-img"
                />
                <input
                  type="file"
                  style={{ display: "none" }}
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                <div className="profile-picture-text">
                  <p className="upload-link" onClick={() => fileInputRef.current.click()}>
                    upload new picture
                  </p>
                  <p className="remove-link">remove</p>
                </div>
              </div>
              <div className="info-list">
                {renderField("name", "Name")}
                {renderField("dateOfBirth", "Date of birth", "date")}
                {renderField("gender", "Gender")}
                {renderField("email", "Email", "email")}
              </div>
            </section>
            <section className="info-section">
              <h3>Account info</h3>
              <div className="info-list">
                {renderField("username", "Username")}
                {renderField("password", "Password", "password")}
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
};

export default Account;