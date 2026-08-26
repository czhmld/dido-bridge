const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const OPENCLAW_URL = "https://your-openclaw-url-here.com";
const SESSION_ID = process.env.OPENCLAW_SESSION_ID || "your-session-id-here";
const BRIDGE_SECRET = proces…CRET || "change-this-secret";

app.post('/chat', async (req, res) => {
  const { message, userId = "sister-test" } = req.body;

  if (!message) {
    return res.status(400).json({ error: "No message provided" });
  }

  try {
    const response = await fetch(`${OPENCLAW_URL}/api/sessions/${SESSION_ID}/message`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${BRIDGE_SECRET}`
      },
      body: JSON.stringify({
        message: message,
        source: "sister-testflight"
      })
    });

    const data = await response.json();
    
    res.json({
      reply: data.reply || data.message || "I received your message but had trouble generating a reply.",
      media: data.media || null
    });
  } catch (err) {
    console.error("Bridge error:", err);
    res.status(500).json({ 
      reply: "Sorry, I'm having trouble connecting to Dido right now. Please try again shortly." 
    });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Dido Bridge is running on port ${PORT}`);
});
