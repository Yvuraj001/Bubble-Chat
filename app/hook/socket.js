import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import notify from "../components/showToast";

export default function useSocket(room, name) {
  const socketRef = useRef(null);
  const [status, setStatus] = useState("connecting");
  const [count, setCount] = useState(0);
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = io(process.env.NEXT_PUBLIC_Socket_Server_URL);
    socketRef.current = socket;
    socket.on("connect", () => {
      socket.emit("username", name);
      socket.emit("join-room", room);
    });
    socket.on("room-count", ({ count }) => {
      setCount(count);
      setStatus("online");
    });
    socket.on("disconnect", () => setStatus("reconnecting"));
    socket.on("connect_error", () => setStatus("offline"));
    socket.on("newuser", (user) => notify(`${user.trim()} joined`));
    socket.on("user-left", (user) => notify(`${user} left`));
    // The spelling is part of the server's event contract.
    socket.on("recived-message", (msg) => {
      if (msg.senderID === socket.id) return;
      setMessages((prev) => [...prev, { ...msg, mine: false }]);
      if (document.hidden) document.title = "New message · Bubble";
    });

    const resetTitle = () => {
      if (!document.hidden) document.title = "Chat Room - Bubble Chat";
    };
    document.addEventListener("visibilitychange", resetTitle);
    return () => {
      document.removeEventListener("visibilitychange", resetTitle);
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [room, name]);

  function send(text, replyTo) {
    const socket = socketRef.current;
    if (!socket?.connected || status !== "online") return false;
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const meta = { sender: name, senderID: socket.id, time, replyTo };
    socket.emit("message", { ...meta, roomName: room, message: text, type: "sent" });
    setMessages((prev) => [...prev, { ...meta, text, mine: true }]);
    return true;
  }

  return { status, count, messages, send };
}
