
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

  // Connect to backend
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

  // Auto-scroll only the messages container
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages]);

  // Join chat
  const joinChat = () => {
    const name = username.trim();

    if (!name) return;

    socket.emit("join-chat", name);
    setUsername(name);
    setJoined(true);
  };

  // Send message
  const sendMessage = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    socket.emit("send-message", message.trim());
    setMessage("");
  };

  // Leave conversation
  const leaveChat = () => {
    socket.emit("leave-chat");

    setJoined(false);
    setUsername("");
    setMessage("");
    setMessages([]);
    setUsers([]);
  };

  const currentUser = users.find(
    (user) => user.id === socket?.id
  );

  return (
    <main className="h-screen w-full overflow-hidden bg-[#e9edef]">

      {!joined ? (

        // LOGIN SCREEN
        <div className="flex h-full items-center justify-center bg-[#e9edef] p-4">

          <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

            <div className="mb-7 text-center">
              <div className="mb-4 text-6xl">💬</div>

              <h1 className="text-3xl font-bold text-[#075e54]">
                WhatsApp Chat
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Connect with people in real time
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
              className="mb-4 w-full rounded-xl border border-gray-300 p-4 text-gray-800 outline-none focus:border-[#25d366]"
            />

            <button
              onClick={joinChat}
              disabled={!username.trim()}
              className="w-full rounded-xl bg-[#075e54] p-4 font-bold text-white transition hover:bg-[#064e46] disabled:opacity-50"
            >
              Join Conversation
            </button>

          </div>
        </div>

      ) : (

        // MAIN CHAT APPLICATION
        <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col overflow-hidden bg-white shadow-xl">

          {/* FIXED HEADER */}
          <header className="z-10 flex h-[75px] shrink-0 items-center justify-between bg-[#075e54] px-4 text-white shadow-md md:px-6">

            <div>
              <h1 className="text-xl font-bold md:text-2xl">
                WhatsApp Chat
              </h1>

              <p className="text-xs text-green-100">
                Real-time messaging
              </p>
            </div>

            <div className="flex items-center gap-3">

              <div className="hidden text-right sm:block">
                <p className="text-xs text-green-100">
                  CONNECTED AS
                </p>

                <p className="font-bold">
                  {currentUser?.username || username}
                </p>
              </div>

              <button
                onClick={leaveChat}
                className="rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold transition hover:bg-red-600 md:px-4"
              >
                Leave Chat
              </button>

            </div>

          </header>

          {/* MAIN BODY */}
          <div className="flex min-h-0 flex-1 overflow-hidden">

            {/* LEFT SIDEBAR */}
            <aside className="flex w-[110px] shrink-0 flex-col border-r border-gray-200 bg-[#f0f2f5] sm:w-[250px] md:w-[320px]">

              {/* SIDEBAR FIXED TITLE */}
              <div className="shrink-0 border-b border-gray-200 bg-white p-3 md:p-5">

                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">

                  <h2 className="font-bold text-gray-800">
                    Online Users
                  </h2>

                  <span className="w-fit rounded-full bg-green-100 px-2 py-1 text-xs font-bold text-green-700">
                    {users.length} Online
                  </span>

                </div>

              </div>

              {/* ONLY USERS LIST SCROLLS */}
              <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2 md:p-3">

                {users.map((user) => {

                  const isMe = user.id === socket?.id;

                  return (
                    <div
                      key={user.id}
                      className={`mb-2 flex items-center gap-2 rounded-xl border p-2 transition md:gap-3 md:p-3 ${
                        isMe
                          ? "border-green-400 bg-green-100 shadow-sm"
                          : "border-transparent bg-white hover:bg-gray-100"
                      }`}
                    >

                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold text-white md:h-11 md:w-11 ${
                        isMe ? "bg-[#075e54]" : "bg-gray-500"
                      }`}>
                        {user.username?.charAt(0).toUpperCase()}
                      </div>

                      <div className="min-w-0 flex-1">

                        <p className="truncate text-xs font-bold text-gray-800 md:text-sm">
                          {user.username}
                        </p>

                        <p className="text-[10px] text-green-600 md:text-xs">
                          ● Online
                        </p>

                      </div>

                      {isMe && (
                        <span className="hidden rounded-md bg-[#075e54] px-2 py-1 text-[10px] font-bold text-white sm:block">
                          YOU
                        </span>
                      )}

                    </div>
                  );
                })}

                {users.length === 0 && (
                  <p className="p-3 text-center text-xs text-gray-400">
                    No online users
                  </p>
                )}

              </div>

              {/* SIDEBAR FIXED FOOTER */}
              <div className="shrink-0 border-t border-gray-200 bg-white p-3">

                <p className="truncate text-xs font-semibold text-gray-600">
                  Your account
                </p>

                <p className="truncate text-sm font-bold text-[#075e54]">
                  {currentUser?.username || username}
                </p>

              </div>

            </aside>

            {/* RIGHT CHAT SECTION */}
            <section className="flex min-w-0 flex-1 flex-col overflow-hidden bg-[#efeae2]">

              {/* CHAT HEADER - FIXED */}
              <div className="flex h-[65px] shrink-0 items-center gap-3 border-b border-gray-200 bg-white px-3 md:px-5">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#075e54] text-xl text-white">
                  💬
                </div>

                <div>
                  <h2 className="font-bold text-gray-800">
                    General Conversation
                  </h2>

                  <p className="text-xs text-green-600">
                    {users.length} people online
                  </p>
                </div>

              </div>

              {/* ONLY MESSAGES SCROLL */}
              <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-3 md:p-6">

                {messages.length === 0 && (
                  <div className="flex min-h-full items-center justify-center">

                    <div className="rounded-2xl bg-white/90 p-6 text-center shadow-sm">

                      <div className="mb-3 text-5xl">
                        👋
                      </div>

                      <h3 className="font-bold text-gray-700">
                        Welcome to the conversation!
                      </h3>

                      <p className="mt-1 text-sm text-gray-500">
                        Send your first message.
                      </p>

                    </div>

                  </div>
                )}

                {messages.map((msg, index) => {

                  const isMe = msg.username === username;

                  return (
                    <div
                      key={msg.id || index}
                      className={`flex ${
                        isMe ? "justify-end" : "justify-start"
                      }`}
                    >

                      <div className={`max-w-[85%] rounded-xl px-4 py-3 shadow-sm md:max-w-[70%] ${
                        isMe
                          ? "rounded-tr-none bg-[#d9fdd3]"
                          : "rounded-tl-none bg-white"
                      }`}>

                        <p className={`mb-1 text-xs font-bold ${
                          isMe ? "text-[#075e54]" : "text-[#128c7e]"
                        }`}>
                          {msg.username}
                          {isMe && " (You)"}
                        </p>

                        <p className="break-words text-sm text-gray-800">
                          {msg.message}
                        </p>

                        <p className="mt-2 text-right text-[10px] text-gray-500">
                          {msg.time}
                        </p>

                      </div>

                    </div>
                  );
                })}

                <div ref={messagesEndRef} />

              </div>

              {/* MESSAGE INPUT - FIXED */}
              <form
                onSubmit={sendMessage}
                className="flex shrink-0 items-center gap-2 border-t border-gray-200 bg-[#f0f2f5] p-3 md:gap-3 md:p-4"
              >

                <input
                  type="text"
                  placeholder="Type a message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="min-w-0 flex-1 rounded-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-[#25d366]"
                />

                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="shrink-0 rounded-full bg-[#075e54] px-5 py-3 font-bold text-white transition hover:bg-[#064e46] disabled:opacity-40"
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
