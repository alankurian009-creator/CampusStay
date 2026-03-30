const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();


app.use(cors());
app.use(express.json());

const roomRoutes = require("./routes/roomRoutes");

app.use("/api/rooms", roomRoutes);


const bookingRoutes = require("./routes/bookingRoutes");

app.use("/api/bookings", bookingRoutes);
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("CampusStay API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});