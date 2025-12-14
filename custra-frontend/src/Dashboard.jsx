import React, { useEffect, useState } from "react";
import { getCustomers, removeStoredToken } from "./network-data";
import { useNavigate } from "react-router-dom";
import { PieChart, Pie, Cell, Legend, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList, LineChart, Line, ResponsiveContainer } from "recharts";

export default function Dashboard({ token, onLogout }) {
  const [customers, setCustomers] = useState([]);
  const [filteredCustomers, setFilteredCustomers] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [barData, setBarData] = useState([]);
  const [ageStats, setAgeStats] = useState([]);
  const [weekdayStats, setWeekdayStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchName, setSearchName] = useState("");
  const [minAge, setMinAge] = useState("");
  const [maxAge, setMaxAge] = useState("");
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({ page: 1, total_pages: 1, total: 0 });
  const [seasonalStats, setSeasonalStats] = useState([]);

  const COLORS = ["#33cc33", "#fffd6eff", "#ff4d4d", "#ff4d4d", "#33cc33"];

  // Redirect ke login jika tidak ada token
  useEffect(() => {
    if (!token) {
      navigate("/");
    }
  }, [token, navigate]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoggingOut) loadCustomers();
  }, [pagination.page, searchName, minAge, maxAge]);

  async function loadCustomers() {
    if (isLoggingOut) return;
    try {
      setLoading(true);
      const params = { page: pagination.page, page_size: 10 };
      if (searchName.trim()) params.name = searchName.trim();
      if (minAge !== "") params.min_age = Number(minAge);
      if (maxAge !== "") params.max_age = Number(maxAge);

      const data = await getCustomers(params);
      const items = data && Array.isArray(data.items) ? data.items : [];
      setCustomers(items);
      setFilteredCustomers(items);
      setPagination({
        page: data.page || 1,
        total_pages: data.total_pages || 1,
        total: data.total || 0,
      });

      if (data.charts && Array.isArray(data.charts.probability_distribution)) {
        setChartData(
          data.charts.probability_distribution.map((entry) => ({
            name: entry.category,
            value: entry.count,
          }))
        );
      } else {
        setChartData([{ name: "No Data", value: 1 }]);
      }

      if (data.charts && Array.isArray(data.charts.job_stats)) {
        const jobBarData = data.charts.job_stats.map((js) => ({
          job: js.job,
          avg_probability: js.avg_probability,
        }));
        setBarData(jobBarData);
      } else {
        setBarData([]);
      }

      if (data.charts && Array.isArray(data.charts.age_stats)) {
        const ageData = data.charts.age_stats.map((a) => ({
          age_bin: a.age_bin,
          avg_probability: a.avg_probability,
        }));
        setAgeStats(ageData);
      } else {
        setAgeStats([]);
      }

      if (data.charts && Array.isArray(data.charts.weekday_stats)) {
        const wd = data.charts.weekday_stats.map((w) => ({
          weekday: w.weekday,
          avg_probability: w.avg_probability
        }));
        setWeekdayStats(wd);
      } else {
        setWeekdayStats([]);
      }

      if (data.charts && Array.isArray(data.charts.seasonal_stats)) {
        const ss = data.charts.seasonal_stats.map((s) => ({
          month: s.month,
          avg_probability: s.avg_probability
        }));
        setSeasonalStats(ss);
      } else {
        setSeasonalStats([]);
      }
    } catch (err) {
      console.error("Error loading customers:", err);
      if (err.message.includes("login kembali") || err.message.includes("401")) {
        setIsLoggingOut(true);
        removeStoredToken();
        setTimeout(() => navigate("/"), 100);
      }
      setCustomers([]);
      setFilteredCustomers([]);
      setChartData([{ name: "No Data", value: 1 }]);
      setBarData([]);
      setAgeStats([]);
      setWeekdayStats([]);
    } finally {
      if (!isLoggingOut) setLoading(false);
    }
  }

  function goToPage(page) {
    if (isLoggingOut) return;
    if (page < 1) page = 1;
    if (page > pagination.total_pages) page = pagination.total_pages;
    setPagination((p) => ({ ...p, page }));
  }

  function handleLogout() {
    setIsLoggingOut(true);
    removeStoredToken();
    if (onLogout) {
      onLogout();
    } else {
      setTimeout(() => navigate("/"), 100);
    }
  }

  if (isLoggingOut) return null;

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
      gap: "50px"
    },
    navLinks: {
      display: "flex",
      gap: "16px",
      alignItems: "center"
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
    navTitle: {
      fontSize: isScrolled ? "22px" : "24px",
      fontWeight: "700",
      color: isScrolled ? "#1e3a8a" : "#ffffff",
      transition: "all 0.3s ease",
      textShadow: isScrolled ? "none" : "0 2px 8px rgba(0,0,0,0.2)",
      cursor: "pointer",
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
      marginTop: "20px"
    },
    chartWrapper: {
      display: "flex",
      justifyContent: "center",
      gap: "50px",
      flexWrap: "wrap",
      marginBottom: "30px",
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

      <div style={styles.page}>
        <div style={styles.content}>
          <h1 style={{ color: "#fff", fontSize: "50px", marginBottom: "80px", textAlign: "center" }}>
            Dashboard
          </h1>

          {/* DONUT + BAR CHART */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "40px",
            marginBottom: "100px",
          }}>
            {/* DONUT CHART */}
            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            }}>
              <h3 style={{ textAlign: "center", marginBottom: "10px", fontWeight: "700" }}>
                Probability Distribution
              </h3>
              <PieChart width={450} height={450}>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={90}
                  outerRadius={150}
                  paddingAngle={3}
                  dataKey="value"
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </div>

            {/* BAR CHART JOB */}
            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)"
            }}>
              <h3 style={{ textAlign: "center", marginBottom: "10px", fontWeight: "700" }}>
                Average Probability by Job
              </h3>
              <BarChart
                width={600}
                height={450}
                data={barData}
                layout="vertical"
                margin={{ top: 20, right: 40, left: 150, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#555" />
                <XAxis type="number" tick={{ fill: "#000" }} domain={[0, 100]} />
                <YAxis type="category" dataKey="job" tick={{ fill: "#000" }} />
                <Tooltip />
                <Bar dataKey="avg_probability" fill="#6EC0FF" barSize={28}>
                  <LabelList
                    dataKey="avg_probability"
                    position="right"
                    formatter={(v) => `${v}%`}
                    style={{ fill: "#000", fontWeight: "600" }}
                  />
                </Bar>
              </BarChart>
            </div>
          </div>

          {/* HISTOGRAM AGE + WEEKDAY COLUMN CHART */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            gap: "40px",
            marginTop: "20px",
            marginBottom: "60px"
          }}>
            {/* AGE HISTOGRAM */}
            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              flex: 1,
              maxWidth: "580px"
            }}>
              <h3 style={{ textAlign: "center", marginBottom: "10px", fontWeight: "700" }}>
                Probability by Age Group
              </h3>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <BarChart
                  width={540}
                  height={350}
                  data={ageStats}
                  margin={{ top: 20, right: 20, left: 30, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="age_bin" angle={-30} interval={0} tick={{ fill: "#000" }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#000" }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Bar dataKey="avg_probability" fill="#6EC0FF" barSize={30}>
                    <LabelList
                      dataKey="avg_probability"
                      position="top"
                      formatter={(v)=>`${v}%`}
                      style={{ fill: "#000" }}
                    />
                  </Bar>
                </BarChart>
              </div>
            </div>

            {/* WEEKDAY BAR */}
            <div style={{
              background: "white",
              padding: "20px",
              borderRadius: "14px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
              flex: 1,
              maxWidth: "580px"
            }}>
              <h3 style={{ textAlign: "center", marginBottom: "10px", fontWeight: "700" }}>
                Probability by Weekday
              </h3>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <BarChart
                  width={540}
                  height={350}
                  data={weekdayStats}
                  margin={{ top: 20, right: 20, left: 30, bottom: 40 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="weekday" tick={{ fill: "#000" }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#000" }} />
                  <Tooltip formatter={(v) => `${v}%`} />
                  <Bar dataKey="avg_probability" fill="#33cc33" barSize={50}>
                    <LabelList
                      dataKey="avg_probability"
                      position="top"
                      formatter={(v)=>`${v}%`}
                      style={{ fill: "#000" }}
                    />
                  </Bar>
                </BarChart>
              </div>
            </div>
          </div>

          {/* SEASONAL TREND */}
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "14px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.15)",
            marginBottom: "100px",
            maxWidth: "1200px",
            overflow: "hidden"
          }}>
            <h3 style={{ textAlign: "center", marginBottom: "20px", fontWeight: "700" }}>
              Seasonal Trend
            </h3>
            <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
              <LineChart
                width={1160}
                height={380}
                data={seasonalStats}
                margin={{ top: 20, right: 30, left: 20, bottom: 40 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: "#000" }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#000" }} />
                <Tooltip formatter={(v) => `${v}%`} />
                <Line
                  type="monotone"
                  dataKey="avg_probability"
                  stroke="#6EC0FF"
                  strokeWidth={4}
                  dot={{ stroke: "#6EC0FF", r: 6 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </div>
          </div>

          {/* CUSTOMER LIST */}
          <h2 style={{ color: "#fff", marginBottom: "20px", textAlign: "center", fontSize: "50px" }}>
            Customer List
          </h2>

          {/* FILTERS */}
          <div style={{
            width: "97%",
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "12px",
            padding: "18px 20px",
            borderRadius: "14px",
            marginBottom: "22px",
            alignItems: "end",
            background: "rgba(255,255,255,0.1)",
          }}>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "white", marginBottom: "8px", display: "block" }}>
                Name:
              </label>
              <input
                style={{
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.8)",
                  background: "white",
                  fontSize: "14px",
                  width: "95%",
                }}
                value={searchName}
                placeholder="Search by name..."
                onChange={(e) => setSearchName(e.target.value)}
                disabled={isLoggingOut}
              />
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "white" }}>Min Age:</label>
              <input
                type="number"
                style={{
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.8)",
                  background: "white",
                  fontSize: "14px",
                  width: "90%",
                }}
                value={minAge}
                onChange={(e) => setMinAge(e.target.value)}
                disabled={isLoggingOut}
              />
            </div>
            <div>
              <label style={{ fontSize: "13px", fontWeight: "600", color: "white" }}>Max Age:</label>
              <input
                type="number"
                style={{
                  padding: "10px 12px",
                  borderRadius: "10px",
                  border: "1px solid rgba(255,255,255,0.8)",
                  background: "white",
                  fontSize: "14px",
                  width: "90%",
                }}
                value={maxAge}
                onChange={(e) => setMaxAge(e.target.value)}
                disabled={isLoggingOut}
              />
            </div>
          </div>

          {/* CUSTOMER TABLE */}
          {loading ? (
            <p style={{ color: "#fff", textAlign: "center", fontSize: "18px" }}>Loading...</p>
          ) : (
            <div style={{
              width: "100%",
              background: "rgba(255,255,255,0.35)",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 2px 15px rgba(0,0,0,0.15)"
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Name</th>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Phone</th>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Age</th>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Contact Method</th>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Score</th>
                    <th style={{ padding: "20px", background: "white", fontSize: "15px", fontWeight: "650", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.15)" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.length > 0 ? (
                    filteredCustomers.map((cust) => (
                      <tr key={cust.customer_id}>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>{cust.name}</td>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>{cust.phone_number}</td>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>{cust.age}</td>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>{cust.contact_method}</td>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>{cust.subscription_probability ?? "N/A"}</td>
                        <td style={{ padding: "14px", fontSize: "14px", textAlign: "center", borderBottom: "1px solid rgba(0,0,0,0.10)", background: "white" }}>
                          <button
                            style={{
                              padding: "6px 16px",
                              backgroundColor: "#1e3a8a",
                              color: "#fff",
                              borderRadius: "20px",
                              border: "none",
                              cursor: "pointer",
                              fontSize: "13px",
                              fontWeight: "600"
                            }}
                            onClick={() => !isLoggingOut && navigate(`/detail/${cust.customer_id}`)}
                            disabled={isLoggingOut}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" style={{ padding: "14px", fontSize: "14px", textAlign: "center", background: "white" }}>
                        No customer found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* PAGINATION */}
          {!loading && pagination.total_pages > 1 && (
            <>
              <div style={{ marginTop: "22px", display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
                <button
                  style={{
                    padding: "8px 14px",
                    borderRadius: "50px",
                    background: "#ffffff",
                    border: "1px solid #d1d5db",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "500",
                    opacity: pagination.page === 1 ? 0.5 : 1,
                  }}
                  disabled={pagination.page === 1 || isLoggingOut}
                  onClick={() => goToPage(pagination.page - 1)}
                >
                  Prev
                </button>
                {(() => {
                  const pages = [];
                  const total = pagination.total_pages;
                  const current = pagination.page;
                  let start = Math.max(1, current - 2);
                  let end = Math.min(total, current + 2);
                  for (let p = start; p <= end; p++) {
                    pages.push(
                      <button
                        key={p}
                        style={{
                          padding: "8px 14px",
                          borderRadius: "50px",
                          background: pagination.page === p ? "#1e3a8a" : "#ffffff",
                          color: pagination.page === p ? "#fff" : "#000",
                          border: "1px solid #d1d5db",
                        }}
                        onClick={() => goToPage(p)}
                        disabled={isLoggingOut}
                      >
                        {p}
                      </button>
                    );
                  }
                  return pages;
                })()}
                <button
                  style={{
                    padding: "8px 14px",
                    borderRadius: "50px",
                    background: "#ffffff",
                    border: "1px solid #d1d5db",
                    cursor: "pointer",
                    opacity: pagination.page === pagination.total_pages ? 0.5 : 1,
                  }}
                  disabled={pagination.page === pagination.total_pages || isLoggingOut}
                  onClick={() => goToPage(pagination.page + 1)}
                >
                  Next
                </button>
              </div>
              <p style={{ color: "#fff", marginTop: "10px", textAlign: "center" }}>
                Page {pagination.page} of {pagination.total_pages} • Total: {pagination.total} customers
              </p>
            </> 
          )}
        </div>
      </div>
    </>
  );
}