import logo from "../assets/logo.jpeg";

export default function ChatBubble({ role, text }) {
  // Format text untuk menampilkan list dengan lebih baik
  const formatText = (text) => {
    // 🔥 SAFE GUARD (WAJIB)
    if (typeof text !== "string") {
      text = text ? JSON.stringify(text) : "";
    }

    const lines = text.split("\n");

    return lines.map((line, idx) => {
      if (/^\d+\./.test(line) || /^[-•*]/.test(line)) {
        return (
          <div key={idx} style={{ marginLeft: "12px", marginBottom: "8px" }}>
            {line}
          </div>
        );
      }
      return <div key={idx}>{line}</div>;
    });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: role === "user" ? "flex-end" : "flex-start",
        marginBottom: "16px",
        animation: "slideIn 0.3s ease",
      }}
    >
      {role === "bot" && (
        <img
          src={logo}
          alt="Bot"
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            objectFit: "cover",
            marginRight: "12px",
            flexShrink: 0,
          }}
        />
      )}
      <div
        className={`bubble ${role}`}
        style={{
          whiteSpace: "pre-line",
          lineHeight: "1.7",
          fontSize: "15px",
        }}
      >
        {formatText(text)}
      </div>
      {role === "user" && (
        <div
          style={{
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginLeft: "12px",
            flexShrink: 0,
            fontSize: "18px",
          }}
        >
          👤
        </div>
      )}
    </div>
  );
}
