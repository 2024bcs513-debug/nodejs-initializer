const express = require("express");
const cors = require("cors");

const { router: entitiesRouter } = require("./modules/entities");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/entities", entitiesRouter);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log("\n\n༼ つ ◕_◕ ༽つ So thats the API url? ༼ つ ◕_◕ ༽つ\n\n");
});

module.exports = app;
