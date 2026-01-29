import { useState, useEffect } from "react";
import { useSocket } from "../context/SocketContext";

export default function ChatBox() {
  const socket = useSocket();
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });
  }, []);

  const sendMessage = () => {
    socket.emit("send-message", msg);
    setMsg("");
  };

  return (
    <div className="border p-3">
      <div className="h-40 overflow-y-auto">
        {messages.map((m, i) => (
          <div key={i}>{m}</div>
        ))}
      </div>
      <input
        className="border p-1"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
