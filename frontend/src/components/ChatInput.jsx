import { useState } from "react";

export default function ChatInput({ onSend }) {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submit = async () => {
    if (!text.trim() || isLoading) return;
    
    setIsLoading(true);
    try {
      await onSend(text);
      setText("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-input">
      <input
        placeholder="💬 Tanyakan tentang wisata Danau Toba..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        disabled={isLoading}
      />
      <button onClick={submit} disabled={isLoading}>
        {isLoading ? (
          <span className="loading"></span>
        ) : (
          <span>➤ Kirim</span>
        )}
      </button>
    </div>
  );
}
