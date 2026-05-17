import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../api/authApi";
import Swal from "sweetalert2";
import TobaImage from "../assets/Toba.png";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // ✅ NEW
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ VALIDASI SEDERHANA
    if (!email || !password) {
      Swal.fire({
        icon: "warning",
        title: "Input tidak lengkap",
        text: "Email dan password wajib diisi",
      });
      return;
    }

    setIsLoading(true);

    try {
      const data = await loginUser({ email, password });
      login(data.session_id, data);

      await Swal.fire({
        icon: "success",
        title: "Login Berhasil!",
        text: `Selamat datang, ${data.name}!`,
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/chat");
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: "Email atau password salah. Silakan coba lagi.",
        confirmButtonColor: "#667eea",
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
            objectFit: "cover",
            margin: "0 auto 20px",
            display: "block",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
          }}
        />

        <h2>Login</h2>

        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginBottom: "24px",
          }}
        >
          Masuk ke akun Anda
        </p>

        <form onSubmit={handleSubmit}>
          <input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          {/* 🔥 PASSWORD FIELD DENGAN TOGGLE */}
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

          <button type="submit" disabled={isLoading}>
            {isLoading ? "Memproses..." : "Login"}
          </button>
        </form>

        <div className="auth-link">
          Belum punya akun? <Link to="/register">Daftar di sini</Link>
        </div>
      </div>
    </div>
  );
}
