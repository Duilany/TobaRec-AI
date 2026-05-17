import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ histories, onSelect, activeId, onNewChat }) {
  const { user } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      style={{
        width: collapsed ? "64px" : "260px",
        height: "100%",
        background: "#f9fafb",
        borderRight: "1px solid #e5e7eb",
        display: "flex",
        flexDirection: "column",
        transition: "width 0.2s",
      }}
    >
      {/* TOP */}
      <div style={{ padding: "12px" }}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          style={{
            background: "none",
            border: "none",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          ☰
        </button>

        {!collapsed && (
          <button
            onClick={onNewChat}
            style={{
              marginTop: "12px",
              width: "100%",
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
              background: "#fff",
              cursor: "pointer",
            }}
          >
            + New Chat
          </button>
        )}
      </div>

      {/* SCROLLABLE HISTORY */}
      {!collapsed && (
        <div style={{ flex: 1, overflowY: "auto", padding: "0 12px" }}>
          <h4 style={{ margin: "8px 0" }}>Riwayat Chat</h4>
          {histories.map((h) => (
            <div
              key={h.id}
              onClick={() => onSelect(h.id)}
              style={{
                padding: "10px",
                marginBottom: "6px",
                borderRadius: "6px",
                cursor: "pointer",
                background: h.id === activeId ? "#e0f2fe" : "#fff",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Judul chat */}
              <div
                style={{
                  fontWeight: "600",
                  fontSize: "14px",
                  marginBottom: "4px",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {h.title || "Chat Baru"}
              </div>
              {/* Preview pesan terakhir */}
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {h.lastMessage || "-"}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* STICKY PROFILE */}
      {!collapsed && (
        <div
          style={{
            padding: "12px",
            borderTop: "1px solid #e5e7eb",
            background: "#f9fafb",
          }}
        >
          <div style={{ fontWeight: "600" }}>{user?.name || "User"}</div>
        </div>
      )}
    </aside>
  );
}
