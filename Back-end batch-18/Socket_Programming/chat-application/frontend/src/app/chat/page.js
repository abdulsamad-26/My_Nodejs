
"use client";

import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

let socket;

export default function Home() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);

  const messagesEndRef = useRef(null);

  // Connect to server
  useEffect(() => {
    socket = io("http://localhost:5000");

    socket.on("receive-message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("users-list", (data) => {
      setUsers(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  // Join chat
  const joinChat = () => {
    if (!username.trim()) return;

    socket.emit("join-chat", username.trim());
    setUsername(username.trim());
    setJoined(true);
  };

  // Send message
  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    socket.emit("send-message", message.trim());
    setMessage("");
  };

  // Find current browser's connected user
  const currentUser = users.find(
    (user) => user.id === socket?.id
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-purple-950 p-4 md:p-8">

      {!joined ? (

        // LOGIN SCREEN
        <div className="flex min-h-[85vh] items-center justify-center">

          <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-2xl">

            <div className="mb-6 text-center">
              <div className="mb-4 text-6xl">💬</div>

              <h1 className="text-3xl font-bold text-white">
                Welcome to Chat
              </h1>

              <p className="mt-2 text-sm text-slate-300">
                Connect and chat in real time
              </p>
            </div>

            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") joinChat();
              }}
              className="mb-4 w-full rounded-xl border border-white/20 bg-white/10 p-4 text-white outline-none placeholder:text-slate-400 focus:border-indigo-400"
            />

            <button
              onClick={joinChat}
              disabled={!username.trim()}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 p-4 font-bold text-white transition hover:scale-[1.02] disabled:opacity-50"
            >
              Join Chat →
            </button>

          </div>
        </div>

      ) : (

        // CHAT SCREEN
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-2xl">

          {/* HEADER */}
          <header className="flex items-center justify-between border-b border-white/10 bg-white/10 p-5">

            <div>
              <h1 className="text-2xl font-bold text-white">
                ChatSpace 💬
              </h1>

              <p className="text-sm text-slate-300">
                Real-time messaging
              </p>
            </div>

            <div className="rounded-xl border border-green-400/30 bg-green-400/10 px-4 py-2">

              <p className="text-xs text-green-300">
                CONNECTED AS
              </p>

              <p className="font-bold text-white">
                {currentUser?.username || username}
              </p>

            </div>

          </header>

          <div className="flex min-h-[650px] flex-col md:flex-row">

            {/* SIDEBAR */}
            <aside className="w-full border-b border-white/10 bg-black/10 p-5 md:w-1/3 md:border-b-0 md:border-r">

              <div className="mb-5 flex items-center justify-between">

                <h2 className="text-lg font-bold text-white">
                  Online Users
                </h2>

                <span className="rounded-full bg-green-400/20 px-3 py-1 text-sm text-green-300">
                  {users.length} Online
                </span>

              </div>

              <div className="space-y-3">

                {users.map((user) => {

                  const isMe = user.id === socket?.id;

                  return (
                    <div
                      key={user.id}
                      className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                        isMe
                          ? "border-indigo-400 bg-indigo-500/30 shadow-lg shadow-indigo-500/20 ring-1 ring-indigo-400"
                          : "border-white/10 bg-white/5 hover:bg-white/10"
                      }`}
                    >

                      <div className={`flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-white ${
                        isMe
                          ? "bg-gradient-to-br from-indigo-400 to-purple-600"
                          : "bg-slate-600"
                      }`}>
                        {user.username?.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="truncate font-semibold text-white">
                          {user.username}
                        </p>

                        <p className="text-xs text-green-300">
                          ● Online
                        </p>

                      </div>

                      {isMe && (
                        <span className="rounded-lg bg-indigo-400 px-2 py-1 text-xs font-bold text-white">
                          YOU
                        </span>
                      )}

                    </div>
                  );
                })}

              </div>

              {/* CURRENT BROWSER INFO */}
              <div className="mt-8 rounded-2xl border border-indigo-400/30 bg-indigo-500/10 p-4">

                <p className="text-xs font-bold tracking-wider text-indigo-300">
                  THIS BROWSER
                </p>

                <p className="mt-2 text-lg font-bold text-white">
                  {currentUser?.username || username}
                </p>

                <p className="mt-1 text-xs text-slate-300">
                  Your active chat identity
                </p>

              </div>

            </aside>

            {/* CHAT AREA */}
            <section className="flex min-h-[550px] flex-1 flex-col">

              {/* CHAT HEADER */}
              <div className="border-b border-white/10 p-5">

                <h2 className="font-bold text-white">
                  General Conversation
                </h2>

                <p className="text-xs text-slate-400">
                  Messages are delivered in real time
                </p>

              </div>

              {/* MESSAGES */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-black/10 p-5">

                {messages.length === 0 && (
                  <div className="flex h-full min-h-[300px] items-center justify-center text-center">

                    <div>
                      <div className="mb-3 text-5xl">👋</div>

                      <p className="font-semibold text-white">
                        No messages yet
                      </p>

                      <p className="text-sm text-slate-400">
                        Start a conversation!
                      </p>
                    </div>

                  </div>
                )}

                {messages.map((msg, index) => {

                  const isMe = msg.username === username;

                  return (
                    <div
                      key={msg.id || index}
                      className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                    >

                      <div className={`max-w-[85%] rounded-2xl p-4 shadow-lg md:max-w-[70%] ${
                        isMe
                          ? "rounded-br-sm bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
                          : "rounded-bl-sm border border-white/10 bg-white/10 text-white"
                      }`}>

                        <div className="mb-2 flex items-center justify-between gap-5">

                          <span className={`text-sm font-bold ${
                            isMe ? "text-indigo-100" : "text-purple-300"
                          }`}>
                            {msg.username}
                            {isMe && " (You)"}
                          </span>

                          <span className="whitespace-nowrap text-xs text-slate-300">
                            {msg.time}
                          </span>

                        </div>

                        <p className="break-words text-sm leading-relaxed">
                          {msg.message}
                        </p>

                      </div>

                    </div>
                  );
                })}

                <div ref={messagesEndRef} />

              </div>

              {/* MESSAGE INPUT */}
              <form
                onSubmit={sendMessage}
                className="flex gap-3 border-t border-white/10 bg-white/5 p-4"
              >

                <input
                  type="text"
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/10 p-4 text-white outline-none placeholder:text-slate-400 focus:border-indigo-400"
                />

                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 font-bold text-white transition hover:scale-105 disabled:opacity-40"
                >
                  Send ➤
                </button>

              </form>

            </section>

          </div>

        </div>
      )}

    </main>
  );
}
