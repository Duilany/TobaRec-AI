import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api/authApi";
import Swal from "sweetalert2";
import TobaImage from "../assets/Toba.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ NEW
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ VALIDASI FRONTEND
    if (password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password terlalu pendek",
        text: "Password minimal 6 karakter",
      });
      return;
    }

    setIsLoading(true);

    try {
      await registerUser({ name, email, password });

      await Swal.fire({
        icon: "success",
        title: "Registrasi Berhasil!",
        text: "Akun Anda telah dibuat. Silakan login.",
        confirmButtonColor: "#667eea",
      });

      navigate("/login");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Registrasi Gagal",
        text: "Email mungkin sudah terdaftar.",
      });
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img
          src={TobaImage}
          alt="Danau Toba"
          style={{
            width: "80px",
            height: "80px",
            borderRadius: "15px",
            margin: "0 auto 20px",
            display: "block",
          }}
        />

        <h2>Daftar Akun</h2>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Nama Lengkap"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={isLoading}
          />

          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          {/* 🔥 PASSWORD FIELD */}
          <div style={{ position: "relative" }}>
            <input
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              style={{ paddingRight: "100px" }}
            />

            {/* 👁️ TOGGLE */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* ✅ HINT */}
          <small
            style={{ color: "#6b7280", display: "block", marginBottom: "10px" }}
          >
            Password minimal 6 karakter
          </small>

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Memproses..." : "Daftar Sekarang"}
          </button>
        </form>

        <div className="auth-link">
          Sudah punya akun? <Link to="/login">Login di sini</Link>
        </div>
      </div>
    </div>
  );
}
