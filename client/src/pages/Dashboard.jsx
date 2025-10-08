// import React, { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';

// const Dashboard = () => {
//   const { user, logout } = useContext(AuthContext);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Welcome, {user?.name}</h1>
//       <p>Email: {user?.email}</p>
//       <p>Role: {user?.role}</p>
//       <button onClick={logout}>Logout</button>
//     </div>
//   );
// };

// export default Dashboard;

import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";

const EditProfileModal = ({ user, onSave, onClose }) => {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h2>Edit Profile</h2>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          style={modalStyles.input}
        />
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Email"
          style={modalStyles.input}
        />
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <button onClick={handleSave} style={modalStyles.saveButton}>Save</button>
          <button onClick={onClose} style={modalStyles.cancelButton}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(user);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.body.style.backgroundColor = theme === "light" ? "#f8fafc" : "#1e293b";
    document.body.style.color = theme === "light" ? "#1e293b" : "#f8fafc";
  }, [theme]);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("token");
  };

  const handleSaveProfile = (updatedUser) => {
    setCurrentUser({ ...currentUser, ...updatedUser });
  };

  return (
    <div style={styles.wrapper}>
      {/* Sidebar */}
      <aside style={styles.sidebar}>
        <h2 style={{ marginBottom: "30px" }}>Admin Panel</h2>
        <nav>
          <ul style={styles.navList}>
            <li>Dashboard</li>
            <li>Profile</li>
            <li>Settings</li>
            <li onClick={handleLogout} style={{ color: "#ef4444", cursor: "pointer" }}>Logout</li>
          </ul>
        </nav>
        {/* <button 
          style={styles.themeButton} 
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button> */}
      </aside>

      <main style={styles.mainContent}>
        <h1>
          Welcome, <span style={{ color: "#2563eb" }}>{currentUser?.name || "User"}</span> 👋
        </h1>
        <p>You are logged in as <b>{currentUser?.role}</b></p>

        <div style={styles.profileCard}>
          <h3>{currentUser?.name}</h3>
          <p>{currentUser?.email}</p>
          <button style={styles.editButton} onClick={() => setIsEditing(true)}>Edit Info</button>
        </div>

        <div style={styles.cardsContainer}>
          {currentUser?.role === "admin" ? (
            <>
              <div style={styles.card}><h3>Total Employees</h3><p>120</p></div>
              <div style={styles.card}><h3>Active Projects</h3><p>15</p></div>
              <div style={styles.card}><h3>Pending Requests</h3><p>8</p></div>
            </>
          ) : (
            <>
              <div style={styles.card}><h3>My Tasks</h3><p>5 Active</p></div>
              <div style={styles.card}><h3>Completed Tasks</h3><p>23</p></div>
              <div style={styles.card}><h3>Next Review</h3><p>12 Oct 2025</p></div>
            </>
          )}
        </div>

        {isEditing && (
          <EditProfileModal 
            user={currentUser} 
            onSave={handleSaveProfile} 
            onClose={() => setIsEditing(false)} 
          />
        )}
      </main>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },
  sidebar: {
    width: "220px",
    // backgroundColor: "#0f172a",
    // color: "#f8fafc",
    padding: "30px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  navList: {
    listStyle: "none",
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    cursor: "pointer",
  },
  themeButton: {
    marginTop: "20px",
    padding: "10px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#2563eb",
    color: "#fff",
  },
  mainContent: {
    flex: 1,
    padding: "40px",
    backgroundColor: "inherit",
  },
  profileCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    display: "inline-block",
    textAlign: "center",
    marginBottom: "30px",
  },
  editButton: {
    marginTop: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    backgroundColor: "#2563eb",
    color: "#fff",
  },
  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "20px",
    textAlign: "center",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },
};

const modalStyles = {
  overlay: {
    position: "fixed",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "300px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%",
  },
  saveButton: {
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "#fff",
    cursor: "pointer",
  },
  cancelButton: {
    padding: "8px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};

export default Dashboard;