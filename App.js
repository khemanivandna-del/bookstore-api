const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

// ✅ Middleware (to read JSON data)
app.use(express.json());

// ✅ Routes
const bookRoutes = require("./routes/bookRoutes");
app.use("/api/books", bookRoutes);

// ✅ Test route (optional)
app.get("/", (req, res) => {
  res.send("Book API is working...");
});

// ✅ MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ Server start
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});