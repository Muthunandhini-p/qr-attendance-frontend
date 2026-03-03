import { useState } from "react";
import Login from "./components/Login";
import Register from "./components/Register";
import GenerateQR from "./components/GenerateQr";
import ScanQR from "./components/ScanQR";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [notification, setNotification] = useState("");

  return (
    <div className="container">
      <h2>QR Attendance System</h2>

      {!isLoggedIn ? (
        <>
          {showRegister ? (
            <>
              <Register onRegisterSuccess={() => setShowRegister(false)} />
              <button
                className="link-btn"
                onClick={() => setShowRegister(false)}
              >
                Already have account? Login
              </button>
            </>
          ) : (
            <>
              <Login onLogin={() => setIsLoggedIn(true)} />
              <button
                className="link-btn"
                onClick={() => setShowRegister(true)}
              >
                New User? Register
              </button>
            </>
          )}
        </>
      ) : (
        <div className="dashboard">
          <GenerateQR />
          <ScanQR
            onAttendanceMarked={() =>
              setNotification("Attendance Marked Successfully ✅")
            }
          />

          {notification && (
            <div className="notification">{notification}</div>
          )}

          <button
            style={{ marginTop: "20px" }}
            onClick={() => setIsLoggedIn(false)}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default App;