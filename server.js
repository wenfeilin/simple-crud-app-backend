require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productRouter = require("./routes/product.route");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mount routers
app.use("/api/products", productRouter);

// Index route
app.get("/", (req, res) => {
  res.send("Hello from NODE API server");
});

async function startServer() {
  try {
    // Connect to db
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Connected to the database!");

    // Start server
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  } catch (err) {
    console.log("Connection failed:" + err.message);
  }
}

startServer();
