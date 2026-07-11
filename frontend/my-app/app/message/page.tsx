"use client";

import { useEffect, useState } from "react";

export default function ChatPage() {
  const [username, setUsername] = useState("dev");
  const [messages, setMessages] = useState<string[]>([]);
  const [newMessage, setNewMessage] = useState("");

  async function loadMessages() {
    try {
      const res = await fetch(
        `http://localhost:8000/messages/${username}`
      );

      const data = await res.json();

      const cleaned = data.messages
        .map((row: string[]) => row[0])
        .filter(Boolean);

      setMessages(cleaned);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  async function sendMessage() {
    if (!newMessage.trim()) {
      return;
    }

    try {
      const res = await fetch(
        `http://localhost:8000/messages/${username}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: newMessage,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        setNewMessage("");
        loadMessages();
      }
    } catch (error) {
      console.error("Send error:", error);
    }
  }

  useEffect(() => {
    loadMessages();

    const interval = setInterval(() => {
      loadMessages();
    }, 2000);

    return () => clearInterval(interval);
  }, [username]);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
      }}
    >
      <h2>
        Talk To {username === "dev" ? "second" : "dev"}
      </h2>

      <select
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="dev">dev</option>
        <option value="second">second</option>
      </select>

      <div
        style={{
          border: "1px solid gray",
          height: "350px",
          overflowY: "auto",
          padding: "10px",
          marginBottom: "10px",
        }}
      >
        {messages.length === 0 ? (
          <p>No messages</p>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              style={{
                marginBottom: "8px",
                padding: "8px",
                border: "1px solid #ddd",
              }}
            >
              {msg}
            </div>
          ))
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <input
          type="text"
          value={newMessage}
          placeholder="Type message..."
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          style={{
            flex: 1,
            padding: "10px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 20px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}