const express = require("express");
const cors = require("cors");
const http = require("http");
const socketIo = require("socket.io");

const setupDatabase = require("./setupDB");
const dishRoutes = require("./routes/dishRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Create server + socket
const server = http.createServer(app);
const io = socketIo(server, {
  cors: { origin: "*" },
});

// Run DB initialization
setupDatabase();

// Routes
app.get("/", (req, res) => {
  res.send("hello world")
})

app.use("/dishes", dishRoutes(io));

// Socket Connect
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
});

// Start server
server.listen(5000, () => {
  console.log("🚀 Backend running at http://localhost:5000");
});
