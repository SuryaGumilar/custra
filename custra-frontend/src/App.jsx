import React, { useState, useEffect } from "react";
import Dashboard from "./Dashboard";
import Home from "./home";
import Login from "./login";
import DetailView from "./DetailView";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { getStoredToken } from "./network-data";

export default function App() {
  const [authedUser, setAuthedUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Cek token saat aplikasi pertama kali dimuat
  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      setAuthedUser({ access_token: token });
    }
  }, []);

  // Redirect ke login jika tidak ada authedUser dan bukan di halaman login
  useEffect(() => {
    if (!authedUser && location.pathname !== "/") {
      navigate("/");
    }
  }, [authedUser, location.pathname, navigate]);

  const handleLoginSuccess = (data) => {
    setAuthedUser(data);
  };

  const handleLogout = () => {
    setAuthedUser(null);
    navigate("/");
  };

  return (
    <>
      <style>{`
        body {
          background: linear-gradient(240deg, #072d73ff, #6EC0FF);
        }
      `}</style>
      <Routes>
        <Route
          path="/"
          element={
            <Login onLoginSuccess={handleLoginSuccess} authedUser={authedUser} />
          }
        />
        <Route
          path="/home"
          element={
            authedUser ? (
              <Home 
                token={authedUser?.access_token} 
                onLogout={handleLogout}
              />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} authedUser={authedUser} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            authedUser ? (
              <Dashboard 
                token={authedUser?.access_token}
                onLogout={handleLogout}
              />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} authedUser={authedUser} />
            )
          }
        />
        <Route
          path="/detail/:id"
          element={
            authedUser ? (
              <DetailView 
                token={authedUser?.access_token}
                onLogout={handleLogout}
              />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} authedUser={authedUser} />
            )
          }
        />
      </Routes>
    </>
  );
}