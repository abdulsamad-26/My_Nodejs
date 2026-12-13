const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

// Middleware
// Middleware kya hota hai?

// Middleware ek function hota hai jo request aur response ke beech execute hota hai.
// Different origins se aane wali requests ko allow karta hai.
app.use(cors());

// Client se aane wale JSON data ko read karne mein help karta hai.
app.use(express.json());

// REST API ROUTES
// Root endpoint

// - app.get() = GET request handle karta hai.
// - / = Route ka path.
// - req = Request object.
// - res = Response object.
// - res.json() = JSON response send karta hai.
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Express Server"
    });
});

// About endpoint
app.get("/about", (req, res) => {
    res.json({
        success: true,
        name: "Socket.IO Learning Server",
        technology: ["Node.js", "Express.js", "Socket.IO"],
        version: "1.0.0"
    });
});

// Ye line bohot important hai!
// Yahan hum Node.js ka HTTP server create kar rahe hain aur uske andar Express application attach kar rahe hain.
// Question: Direct app.listen() kyun nahi use kiya?
// Because humein same HTTP server par Express aur Socket.IO dono chalane hain.
// Create HTTP server using Express
const server = http.createServer(app);

// Attach Socket.IO to the same HTTP server
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// SOCKET CONNECTION
io.on("connection", (socket) => {

    console.log("New client connected:", socket.id);

    // Send welcome event to connected client
    socket.emit("welcome", {
        message: "Successfully connected to Socket.IO",
        socketId: socket.id
    });

    // Listen for client event
    socket.on("message", (data) => {

        console.log("Message received:", data);

        socket.emit("response", {
            message: "Message received successfully",
            data: data
        });

    });
    
    // Disconnect event
    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });

});

// ONE PORT FOR BOTH EXPRESS AND SOCKET.IO
server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
