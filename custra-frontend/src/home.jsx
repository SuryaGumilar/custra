import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import homeImage from './assets/main.png';
import { removeStoredToken } from "./network-data";

export default function Home({ token, onLogout }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  // Redirect ke login jika tidak ada token
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleLogout() {
    removeStoredToken();
    if (onLogout) {
      onLogout(); // Panggil fungsi dari App.jsx
    }
  }

  const styles = {
    page: {
      background: "linear-gradient(240deg, #072d73ff, #6EC0FF)",
      minHeight: "100vh",
      paddingTop: isScrolled ? "70px" : "80px",
      paddingBottom: "40px",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      transition: "padding-top 0.3s ease",
    },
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
    content: {
      width: "85%",
      maxWidth: "1200px",
      marginTop: "40px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "60px",
      minHeight: "calc(100vh - 160px)",
    },
    leftSection: {
      flex: 1,
      color: "white",
    },
    title: {
      fontSize: "48px",
      fontWeight: "700",
      marginBottom: "30px",
      lineHeight: "1.2",
      color: "white",
    },
    description: {
      fontSize: "18px",
      lineHeight: "1.8",
      marginBottom: "20px",
      color: "rgba(255, 255, 255, 0.95)",
    },
    ctaButton: {
      marginTop: "30px",
      padding: "14px 32px",
      background: "white",
      color: "#072d73ff",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
    },
    rightSection: {
      flex: 1,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    image: {
      width: "100%",
      maxWidth: "500px",
      height: "auto",
    },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        * {
          font-family: 'Poppins', sans-serif !important;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

      {/* NAVBAR */}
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
                e.target.style.backgroundColor = isScrolled
                  ? "rgba(7, 45, 115, 0.1)"
                  : "rgba(255, 255, 255, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
              }}
            >
              Home
            </div>
            <div
              style={styles.navLink}
              onClick={() => navigate("/dashboard")}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = isScrolled
                  ? "rgba(7, 45, 115, 0.15)"
                  : "rgba(255, 255, 255, 0.3)";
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

      <div style={styles.page}>
        <div style={styles.content}>
          <div style={styles.leftSection}>
            <h1 style={styles.title}>Custra</h1>
            <p style={styles.description}>
              Custra adalah platform <strong>Predictive Lead Scoring</strong> berbasis
              Machine Learning yang secara spesifik dikembangkan untuk Divisi Penjualan
              Bank.
            </p>
            <p style={styles.description}>
              Tujuan utama Custra adalah mengidentifikasi dan memprioritaskan prospek
              nasabah yang memiliki probabilitas tertinggi untuk menempatkan dananya dalam
              produk <strong>Deposito Berjangka</strong>.
            </p>
            <button
              style={styles.ctaButton}
              onClick={() => navigate("/dashboard")}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
              }}
            >
              Get Started
            </button>
          </div>
          <div style={styles.rightSection}>
            <img src={homeImage} alt="Analytics Dashboard" style={styles.image} />
          </div>
        </div>
      </div>
    </>
  );
}