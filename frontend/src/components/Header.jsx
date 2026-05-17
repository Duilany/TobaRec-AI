import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";
import { getProfile } from "../api/authApi";
import logo from "../assets/logo.jpeg";
import Swal from "sweetalert2";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { user, logout } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();

  const [openDropdown, setOpenDropdown] = useState(false);
  const [profile, setProfile] = useState(null);

  const handleTitleClick = () => {
    if (user) {
      navigate("/chat?new=true");
    } else {
      navigate("/");
    }
  };

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Logout?",
      text: "Apakah Anda yakin ingin keluar?",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#94a3b8",
      confirmButtonText: "Ya, Logout",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      logout();
      navigate("/");
      Swal.fire({
        icon: "success",
        title: "Logout Berhasil",
        text: "Sampai jumpa lagi!",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  };

  // Ambil profile saat dropdown dibuka
  useEffect(() => {
    if (openDropdown && user?.id) {
      getProfile(user.id)
        .then((res) => setProfile(res))
        .catch((err) => console.error("Error ambil profile:", err));
    }
  }, [openDropdown, user]);

  // Tutup dropdown saat klik luar
  useEffect(() => {
    const handleClickOutside = () => setOpenDropdown(false);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header
      style={{
        height: "70px",
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(10px)",
        boxShadow: "0 2px 20px rgba(0, 0, 0, 0.1)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* LOGO */}
      <div
        onClick={handleTitleClick}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          cursor: "pointer",
        }}
      >
        <img
          src={logo}
          alt="Logo"
          style={{
            width: "44px",
            height: "44px",
            borderRadius: "12px",
          }}
        />
        <h1
          style={{
            fontSize: "22px",
            margin: 0,
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontWeight: "800",
          }}
        >
          Wisata Danau Toba
        </h1>
      </div>

      {/* BELUM LOGIN */}
      {!user && (
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="theme-toggle-btn"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          <Link to="/login">
            <button className="btn">Login</button>
          </Link>
          <Link to="/register">
            <button className="btn">Register</button>
          </Link>
        </div>
      )}

      {/* SUDAH LOGIN */}
      {user && (
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="theme-toggle-btn"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          <div style={{ position: "relative" }}>
            {/* BUTTON USER */}
            <div
              onClick={(e) => {
                e.stopPropagation();
                setOpenDropdown(!openDropdown);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 18px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "12px",
                color: "white",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              👤 {user.name} ▼
            </div>

            {/* DROPDOWN PROFILE */}
            {openDropdown && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: "60px",
                  width: "260px",
                  background: "white",
                  borderRadius: "16px",
                  boxShadow: "0 15px 40px rgba(0,0,0,0.15)",
                  padding: "20px",
                  zIndex: 999,
                  textAlign: "center",
                }}
              >
                {!profile ? (
                  <p>Loading...</p>
                ) : (
                  <>
                    {/* AVATAR */}
                    <div
                      style={{
                        width: "70px",
                        height: "70px",
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "24px",
                        fontWeight: "bold",
                        margin: "0 auto 12px",
                      }}
                    >
                      {profile.name.charAt(0).toUpperCase()}
                    </div>

                    <h3>{profile.name}</h3>
                    <p style={{ color: "#666", fontSize: "14px" }}>
                      {profile.email}
                    </p>

                    <button
                      onClick={() => {
                        setOpenDropdown(false);
                        handleLogout();
                      }}
                      style={{
                        marginTop: "15px",
                        width: "100%",
                        padding: "10px",
                        borderRadius: "10px",
                        border: "none",
                        background: "#dc2626",
                        color: "white",
                        cursor: "pointer",
                      }}
                    >
                      🚪 Logout
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
