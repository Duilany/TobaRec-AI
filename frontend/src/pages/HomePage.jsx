import { useState, useRef, useEffect } from "react";
import ChatInput from "../components/ChatInput";
import ChatBubble from "../components/ChatBubble";
import TypingIndicator from "../components/TypingIndicator";
import { askRag } from "../api/ragApi";
import TobaImage from "../assets/Toba.png";
import Swal from "sweetalert2";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatBoxRef = useRef(null);

  // Auto scroll to bottom when new message
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text) => {
    const userMsg = { role: "user", text };
    setMessages((prev) => [...prev, userMsg]);

    // Show typing indicator
    setIsTyping(true);

    try {
      const answer = await askRag(text);
      // Hide typing and add answer
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text: answer }]);
    } catch (err) {
      setIsTyping(false);
      
      // Show error notification
      Swal.fire({
        icon: "error",
        title: "Terjadi Kesalahan",
        text: "Maaf, sistem sedang mengalami gangguan. Silakan coba lagi.",
        confirmButtonColor: "#667eea",
      });
    }
  };

  const exampleQuestions = [
    "Rekomendasi wisata alam di sekitar Danau Toba",
    "Tempat wisata budaya di Pulau Samosir",
    "Wisata keluarga yang cocok di Toba",
  ];

  const handleExampleClick = (question) => {
    handleSend(question);
  };

  return (
    <div className="chat-container">
      <div className="chat-box" ref={chatBoxRef}>
        {messages.length === 0 ? (
          <div className="chat-intro">
            <img src={TobaImage} alt="Danau Toba" className="intro-image" />

            <h2>Sistem Rekomendasi Wisata Danau Toba</h2>
            <p>
              Temukan destinasi wisata terbaik di sekitar Danau Toba
              <br />
              berdasarkan preferensi dan kebutuhan Anda.
            </p>

            <p style={{ marginTop: "32px", fontWeight: "500", color: "#374151" }}>
              Contoh pertanyaan:
            </p>
            <ul>
              {exampleQuestions.map((question, idx) => (
                <li key={idx} onClick={() => handleExampleClick(question)}>
                  {question}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            {messages.map((m, i) => (
              <ChatBubble key={i} role={m.role} text={m.text} />
            ))}
            {isTyping && <TypingIndicator />}
          </>
        )}
      </div>
      <ChatInput onSend={handleSend} />
    </div>
  );
}
