require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const fileRoutes = require('./routes/fileRoutes');
const auditRoutes = require('./routes/auditRoutes');
(async () => {
  try {
    await connectDB();
    const app = express();

    app.use(express.json());

    app.use("/files", fileRoutes);
    app.use("/audit",auditRoutes)

    app.get("/", (req, res) => {
      res.send("API is running...");
    });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
})();
