const express = require("express");
const bodyParser = require("body-parser");
const serverless = require("serverless-http");

const app = express();

// Middleware to parse Slack's form data
app.use(bodyParser.urlencoded({ extended: true }));

// Root route (for testing)
app.get("/", (req, res) => {
  res.send("🚀 Express app is running on Vercel");
});

// Slash command route
app.post("/slash", (req, res) => {
  const userId = `https://meet.google.com/ikw-ghpa-yqb`;

  res.json({
    response_type: "in_channel", // "ephemeral" = only visible to user
    text: `👋 Hello <@${userId}>! This is your predefined message 🎉`
  });
});

// Export as serverless function for Vercel
module.exports = app;
module.exports.handler = serverless(app);
