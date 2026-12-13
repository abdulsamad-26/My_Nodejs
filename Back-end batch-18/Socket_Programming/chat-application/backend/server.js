
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Store online users
let users = [];

// Root route
app.get("/", (req, res) => {
    res.send("Chat Backend Running");
});

// Socket connection
io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    // User joins
    socket.on("join-chat", (username) => {

        socket.username = username;

        users.push({
            id: socket.id,
            username: username
        });

        io.emit("users-list", users);

        io.emit("user-joined", {
            username: username
        });

    });

    // Receive and broadcast message
    socket.on("send-message", (message) => {

        if (!socket.username || typeof message !== "string") {
            return;
        }

        const chatMessage = {
            id: socket.id + Date.now(),
            username: socket.username,
            message: message,
            time: new Date().toLocaleTimeString()
        };

        io.emit("receive-message", chatMessage);

    });

    // Disconnect
    socket.on("disconnect", () => {

        users = users.filter(
            user => user.id !== socket.id
        );

        io.emit("users-list", users);

        if (socket.username) {
            io.emit("user-left", {
                username: socket.username
            });
        }

        console.log("User disconnected:", socket.id);

    });

});

// Start server
server.listen(5000, () => {
    console.log("Backend is running on port https://localhost:5000");
});

// kuch nhi milai ga tumhe ooooooooooooooooooooooo!