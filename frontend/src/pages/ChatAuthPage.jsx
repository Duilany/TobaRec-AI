import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import ChatInput from "../components/ChatInput";
import ChatBubble from "../components/ChatBubble";
import { askRag } from "../api/ragApi";
import { useLocation } from "react-router-dom";
import { getChatHistory } from "../api/chatApi";

const BASE_URL = "http://127.0.0.1:8000";

export default function ChatAuthPage() {
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [histories, setHistories] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const location = useLocation();
  const hasLoaded = useRef(false);
  const [isSending, setIsSending] = useState(false);

  // =========================
  // LOAD SESSION & CHAT AWAL
  // =========================
  useEffect(() => {
    if (!user || hasLoaded.current) return;

    const loadSessions = async () => {
      try {
        const res = await fetch(`${BASE_URL}/chat/sessions?user_id=${user.id}`);
        const data = await res.json();

        const sessions = data.sessions || [];
        setHistories(sessions);

        if (sessions.length > 0) {
          const latest = sessions[0];
          setActiveChatId(latest.id);

          const history = await getChatHistory(user.id, latest.id);

          // 🔥 FILTER DUPLIKAT (jaga-jaga kalau DB masih kotor)
          const unique = [];
          const seen = new Set();

          history.forEach((h) => {
            const key = h.role + "-" + h.message;
            if (!seen.has(key)) {
              seen.add(key);
              unique.push(h);
            }
          });

          setMessages(
            unique.map((h) => ({
              role: h.role === "assistant" ? "bot" : "user",
              text: h.message,
            })),
          );
        }

        hasLoaded.current = true;
      } catch (err) {
        console.error("Gagal load sessions:", err);
      }
    };

    loadSessions();
  }, [user]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const isNew = params.get("new");

    if (isNew === "true") {
      // 🔥 RESET CHAT
      setMessages([]);
      setActiveChatId(null);

      // supaya tidak reload lagi terus
      hasLoaded.current = true;
    }
  }, [location]);
  // =========================
  // PILIH CHAT LAMA
  // =========================
  const handleSelectChat = async (sessionId) => {
    setActiveChatId(sessionId);

    try {
      const history = await getChatHistory(user.id, sessionId);

      const unique = [];
      const seen = new Set();

      history.forEach((h) => {
        const key = h.role + "-" + h.message;
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(h);
        }
      });

      setMessages(
        unique.map((h) => ({
          role: h.role === "assistant" ? "bot" : "user",
          text: h.message,
        })),
      );
    } catch (err) {
      console.error("Gagal load chat:", err);
    }
  };

  // =========================
  // NEW CHAT
  // =========================
  const handleNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
  };

  // =========================
  // SEND CHAT (FINAL FIX)
  // =========================
  const handleSend = async (text) => {
    if (!text || !text.trim() || !user?.id || isSending) return;

    setIsSending(true);

    let sessionId = activeChatId;

    if (!sessionId) {
      sessionId = crypto.randomUUID();
      setActiveChatId(sessionId);
    }

    setMessages((prev) => [...prev, { role: "user", text }]);

    try {
      // 🔥 PANGGIL BACKEND /chat (bukan askRag langsung)
      const res = await fetch(`${BASE_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: user.id,
          session_id: sessionId,
          role: "user",
          message: text,
        }),
      });

      const data = await res.json();

      let answer = data.answer || "";

      if (!answer || answer.toLowerCase().includes("tidak ditemukan")) {
        answer = "Maaf, saya belum menemukan rekomendasi yang sesuai.";
      }

      setMessages((prev) => [...prev, { role: "bot", text: answer }]);
    } catch (err) {
      console.error("ERROR:", err);

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: "Terjadi kesalahan saat memproses" },
      ]);
    }

    setIsSending(false);
  };

  return (
    <div style={{ display: "flex", height: "calc(100vh - 56px)" }}>
      <Sidebar
        histories={histories}
        activeId={activeChatId}
        onSelect={handleSelectChat}
        onNewChat={handleNewChat}
      />

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {messages.length === 0 ? (
          <div style={{ margin: "auto", textAlign: "center" }}>
            <h1>Apa yang ingin anda ketahui?</h1>
            <ChatInput onSend={handleSend} />
          </div>
        ) : (
          <>
            <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
              {messages.map((m, i) => (
                <ChatBubble
                  key={`${m.role}-${i}`}
                  role={m.role}
                  text={m.text}
                />
              ))}
            </div>
            <ChatInput onSend={handleSend} />
          </>
        )}
      </main>
    </div>
  );
}
