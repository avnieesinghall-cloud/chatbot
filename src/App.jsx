import { useState, useRef, useEffect } from "react";
import "./App.css";

export default function App() {
  function getTime() {
    return new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats");
    return saved
      ? JSON.parse(saved)
      : [
          {
            name: "ChatBot 🤖",
            avatar: "🤖",
            messages: [
              {
                text: "Hello 👋 I am your chatbot",
                sender: "bot",
                time: getTime()
              }
            ]
          }
        ];
  });

  const [activeChat, setActiveChat] = useState(0);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newChats = [...chats];

    newChats[activeChat].messages.push({
      text: input,
      sender: "user",
      time: getTime()
    });

    setChats(newChats);
    setInput("");

    if (activeChat === 0) {
      setTyping(true);

      setTimeout(() => {
        newChats[0].messages.push({
          text: "Bot: " + input,
          sender: "bot",
          time: getTime()
        });

        setChats([...newChats]);
        setTyping(false);
      }, 1000);
    }
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, typing]);

  const addNewChat = () => {
    const name = prompt("Enter chat name:");
    if (!name) return;

    const newChat = {
      name,
      avatar: "👤",
      messages: []
    };

    setChats((prev) => [...prev, newChat]);
  };

  return (
    <div className="app">

      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <span>Chats</span>
          <button onClick={addNewChat}>➕</button>
        </div>

        {chats.map((chat, i) => (
          <div
            key={i}
            className={`chat-item ${activeChat === i ? "active" : ""}`}
            onClick={() => setActiveChat(i)}
          >
            <span className="avatar">{chat.avatar}</span>
            {chat.name}
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="chat-area">

        <div className="chat-header">
          <span className="avatar">{chats[activeChat].avatar}</span>
          {chats[activeChat].name}
        </div>

        <div className="messages">
          {chats[activeChat].messages.map((msg, i) => (
            <div key={i} className={`message ${msg.sender}`}>
              <div className={`bubble ${msg.sender}`}>
                {msg.text}
                <div className="time">{msg.time}</div>
              </div>
            </div>
          ))}

          {typing && <div className="typing">Bot is typing...</div>}

          <div ref={bottomRef}></div>
        </div>

        <form onSubmit={sendMessage} className="input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message"
          />
          <button type="submit">➤</button>
        </form>

      </div>
    </div>
  );
}