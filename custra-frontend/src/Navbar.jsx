import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { removeStoredToken } from "./network-data";

export default function Navbar({ token, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Redirect ke login jika tidak ada token
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleLogout() {
    removeStoredToken();
    if (onLogout) {
      onLogout();
    } else {
      navigate("/");
    }
  }

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      background: isScrolled ? "rgba(255, 255, 255, 0.98)" : "transparent",
      boxShadow: isScrolled ? "0 4px 20px rgba(0,0,0,0.15)" : "none",
      padding: "30px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      zIndex: 1000,
      transition: "all 0.3s ease",
      backdropFilter: isScrolled ? "blur(10px)" : "none",
    },

    navLeft: {
      display: "flex",
      alignItems: "center",
      gap: "50px",
    },

    navTitle: {
      fontSize: isScrolled ? "22px" : "24px",
      fontWeight: "700",
      color: isScrolled ? "#1e3a8a" : "#ffffff",
      transition: "all 0.3s ease",
      textShadow: isScrolled ? "none" : "0 2px 8px rgba(0,0,0,0.2)",
      cursor: "pointer",
    },

    navLinks: {
      display: "flex",
      gap: "16px",
      alignItems: "center",
    },

    navLink: {
      padding: "8px 20px",
      fontSize: "14px",
      fontWeight: "500",
      color: isScrolled ? "#1e3a8a" : "#ffffff",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      backgroundColor: "transparent",
    },

    logoutButton: {
      padding: "10px 24px",
      backgroundColor: isScrolled ? "#2e59a8ff" : "white",
      color: isScrolled ? "white" : "#2e59a8ff",
      borderRadius: "8px",
      border: isScrolled ? "none" : "2px solid rgba(255, 255, 255, 0.5)",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "600",
      transition: "all 0.3s ease",
      backdropFilter: isScrolled ? "none" : "blur(10px)",
    },
  }

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
          * {
            font-family: 'Poppins', sans-serif !important;
          }
        `}
      </style>
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <div style={styles.navTitle} onClick={() => navigate("/home")}>
            CUSTRA
          </div>
          <div style={styles.navLinks}>
            <div 
              style={styles.navLink}
              onClick={() => navigate("/home")}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = isScrolled ? "rgba(7, 45, 115, 0.1)" : "rgba(255, 255, 255, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
              }}
            >
              Home
            </div>
            <div 
              style={{...styles.navLink}}
              onClick={() => navigate("/dashboard")}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = isScrolled ? "rgba(7, 45, 115, 0.15)" : "rgba(255, 255, 255, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
              }}
            >
              Dashboard
            </div>
          </div>
        </div>
        <button
          style={styles.logoutButton}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = "#6EC0FF";
            e.target.style.color = "white";
            e.target.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = isScrolled ? "#072d73ff" : "white";
            e.target.style.color = isScrolled ? "white" : "#072d73ff";
            e.target.style.transform = "translateY(0)";
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </>
  );
}