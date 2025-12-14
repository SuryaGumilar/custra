import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCustomerById } from "./network-data";

export default function DetailView({ token }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchDetail() {
      try {
        const result = await getCustomerById(id, token);
        setData(result);
      } catch (err) {
        console.error("Error mengambil detail:", err);
      }
    }

    fetchDetail();
  }, [id, token]);

  if (!data) {
    return (
      <div style={{ padding: "150px 20px", textAlign: "center", color: "white" }}>
        <h2>Sedang memuat data...</h2>
      </div>
    );
  }

  // ===================== STYLE =====================
  const styles = {
    page: {
      width: "100%",
      minHeight: "100vh",
      background: "linear-gradient(240deg, #072d73ff, #6EC0FF)",
      padding: "40px 20px 80px",
      boxSizing: "border-box",
      display: "flex",
      justifyContent: "center",
    },

    container: {
      width: "90%",
      maxWidth: "1200px",
      background: "rgba(255,255,255,0.35)",
      padding: "40px",
      borderRadius: "12px",
      border: "2px solid rgba(255,255,255,0.5)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.20)",
    },

    title: {
      textAlign: "center",
      marginBottom: "25px",
      fontSize: "35px",
      fontWeight: "700",
      color: "white",
    },

    backBtn: {
      padding: "10px 18px",
      background: "#1e3a8a",
      border: "none",
      color: "white",
      borderRadius: "8px",
      cursor: "pointer",
      marginBottom: "25px",
      fontWeight: "600",
      fontSize: "15px",
      transition: "0.2s",
    },

    backBtnHover: {
      background: "#3b82f6",
    },

    whiteCard: {
      background: "white",
      padding: "25px",
      borderRadius: "12px",
      marginBottom: "30px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
    },

    label: {
      fontWeight: "600",
      marginBottom: "5px",
      color: "#333",
    },

    rowSB: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
      fontSize: "17px",
      color: "#444",
    },
  };

  // ===================== UI =====================

  return (
    <>
      {/* FONT */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
          * {
            font-family: 'Poppins', sans-serif !important;
          }
        `}
      </style>

      <div style={styles.page}>
        <div style={styles.container}>

          {/* BUTTON BACK */}
          <button
            onClick={() => navigate(-1)}
            style={styles.backBtn}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.backBtnHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.backBtn)}
          >
            ← Back to Dashboard
          </button>

          {/* TITLE */}
          <h3 style={styles.title}>Customer Detail</h3>

          {/* CALL BUTTON */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
            <a
              href={`tel:${data.phone_number}`}
              style={{
                width: "50px",
                height: "50px",
                background: "white",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "2px solid rgba(0,0,0,0.15)",
                textDecoration: "none",
                color: "black",
                fontSize: "24px",
                fontWeight: "600",
              }}
            >
              📞
            </a>
          </div>

          {/* PROFILE CARD */}
          <div style={styles.whiteCard}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  background: "#e0e0e0",
                  marginRight: "25px",
                  borderRadius: "10px",
                  border: "1px solid #999",
                }}
              />

              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "700", fontSize: "24px", marginBottom: "8px" }}>
                  {data.name}
                </div>

                {/* ✅ ADD: SUBSCRIPTION PROBABILITY */}
                <div
                  style={{
                    fontSize: "16px",
                    marginTop: "4px",
                    color: "#1e3a8a",
                    fontWeight: "600",
                  }}
                >
                  Subscription Probability:{" "}
                  {data.subscription_probability === null
                    ? "N/A"
                    : data.subscription_probability.toFixed(2) + "%"}
                </div>
              </div>

              <div style={{ fontSize: "18px", color: "#666", textAlign: "right" }}>
                <div style={{ fontWeight: "600", marginBottom: "5px" }}>Job</div>
                <div>{data.job}</div>
              </div>
            </div>

            {/* GRID */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "30px",
                fontSize: "17px",
                paddingTop: "20px",
                borderTop: "1px solid #e0e0e0",
              }}
            >
              <div>
                <div style={styles.label}>Age</div>
                <div>{data.age}</div>
              </div>

              <div>
                <div style={styles.label}>Phone</div>
                <div>{data.phone_number}</div>
              </div>

              <div>
                <div style={styles.label}>Education</div>
                <div>{data.education}</div>
              </div>
            </div>
          </div>

          {/* TWO COLUMN LAYOUT */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>

            {/* LEFT */}
            <div>
              {/* FINANCIAL PROFILE */}
              <div style={styles.whiteCard}>
                <div style={{ fontWeight: "700", marginBottom: "20px", fontSize: "20px" }}>
                  FINANCIAL PROFILE
                </div>

                <div style={{ display: "flex", gap: "15px" }}>
                  {[
                    ["Housing Loan", data.has_housing_loan],
                    ["Personal Loan", data.has_personal_loan],
                    ["Credit Default", data.has_default_credit],
                  ].map(([title, value], i) => (
                    <div key={i} style={{ flex: 1, textAlign: "center" }}>
                      <div style={{ marginBottom: "10px", fontWeight: "600" }}>{title}</div>
                      <button
                        style={{
                          background: "#1e3a8a",
                          padding: "10px",
                          border: "1px solid #ccc",
                          width: "100%",
                          borderRadius: "6px",
                          fontSize: "14px",
                          color: "white"
                        }}
                      >
                        {value}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CONTACT & HISTORY */}
              <div style={styles.whiteCard}>
                <div style={{ fontWeight: "700", marginBottom: "20px", fontSize: "20px" }}>
                  CONTACT & CAMPAIGN HISTORY
                </div>

                {[
                  ["Last Contact", `${data.last_contact_weekday}, ${data.last_contact_month}`],
                  ["Method", data.contact_method],
                  ["Duration", `${data.last_call_duration_sec} Sec`],
                  ["Current Campaign Contacts", data.current_campaign_contacts],
                  ["Days Since Last Campaign", data.days_since_last_campaign],
                  ["Previous Contact", data.previous_campaign_contacts],
                  ["Previous Outcome", data.previous_campaign_outcome],
                ].map(([labelTxt, value], i) => (
                  <div key={i} style={styles.rowSB}>
                    <span style={{ fontWeight: "600" }}>{labelTxt}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div>
              <div style={styles.whiteCard}>
                <div
                  style={{
                    fontWeight: "700",
                    marginBottom: "20px",
                    fontSize: "20px",
                    textAlign: "center",
                  }}
                >
                  ECONOMIC INDICATORS
                </div>

                {[
                  ["Employment Rate", data.employment_variation_rate],
                  ["CPI", data.consumer_price_index],
                  ["Confidence Index", data.consumer_confidence_index],
                  ["Euribor 3M", data.euribor_3m_rate],
                ].map(([labelTxt, value], i) => (
                  <div key={i} style={styles.rowSB}>
                    <span style={{ fontWeight: "600" }}>{labelTxt}</span>
                    <span>{value}</span>
                  </div>
                ))}

                <hr style={{ borderTop: "2px solid #e0e0e0", margin: "20px 0" }} />

                <div style={styles.rowSB}>
                  <span style={{ fontWeight: "600" }}>Number of Employed</span>
                  <span>{data.number_of_employed}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}
