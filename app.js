const express = require("express");
const cors = require("cors");

const entityRoutes = require("./routes/entitiesRoute");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Routes
app.use("/entities", entityRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("\n\n༼ つ ◕_◕ ༽つ So thats the API url? ༼ つ ◕_◕ ༽つ\n\n");
});
