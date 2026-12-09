
import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

const SocketEg = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [connected, setConnected] = useState(false);
  const [socketId, setSocketId] = useState(null);
  const socketRef = useRef(null);

  useEffect(() => {
    const socket = io("http://localhost:3000", {
      withCredentials: true
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      console.log("Server Connected:", socket.id);
      setConnected(true);
      setSocketId(socket.id);
    });

    socket.on("connect_error", (error) => {
      console.log("Socket Authentication Error:", error.message);
      setConnected(false);
    });

    socket.on("disconnect", () => {
      console.log("User Disconnected");
      setConnected(false);
      setSocketId(null);
    });

    socket.on("receiveMessage", (data) => {
      console.log("Message Received:", data);
      setMessages((currentMessages) => [...currentMessages, data]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    const messageText = message.trim();

    if (!messageText || !socketRef.current?.connected) {
      return;
    }

    socketRef.current.emit("sendMessage", messageText);
    setMessage("");
  };

  return (
    <div>
      <h1>Socket.IO</h1>

      <p>{connected ? "Connected" : "Disconnected"}</p>

      {socketId && <p>Socket ID: {socketId}</p>}

      <form onSubmit={handleSubmit}>
        <Input
          placeholder="Enter message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />

        <Button type="submit" disabled={!connected}>
          Send 🔥
        </Button>
      </form>

      <h2>Messages</h2>

      {messages.map((msg, index) => (
        <p key={index}>
          {msg.senderId}: {msg.message}
        </p>
      ))}
    </div>
  );
};

export default SocketEg;
