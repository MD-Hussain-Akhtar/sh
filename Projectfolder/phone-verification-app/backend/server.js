require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const client = require('twilio')(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// -----------------------------
// Send verification code
// -----------------------------
app.post('/send-code', async (req, res) => {
  let { phone } = req.body;
  phone = phone.trim();

  // Auto-add +91 if 10 digits
  if (/^\d{10}$/.test(phone)) {
    phone = '+91' + phone;
  } else if (!phone.startsWith('+')) {
    phone = '+' + phone.replace(/\s+/g, '');
  }

  try {
    const verification = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID)
      .verifications.create({ to: phone, channel: 'sms' });

    res.json({ status: verification.status, phone });
  } catch (err) {
    console.error("Twilio error:", err);
    res.status(500).json({ error: err.message });
  }
});

// -----------------------------
// Verify the OTP code
// -----------------------------
app.post('/verify-code', async (req, res) => {
  let { phone, code } = req.body;
  phone = phone.trim();

  if (/^\d{10}$/.test(phone)) {
    phone = '+91' + phone;
  } else if (!phone.startsWith('+')) {
    phone = '+' + phone.replace(/\s+/g, '');
  }

  try {
    const verification_check = await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID)
      .verificationChecks.create({ to: phone, code });

    if (verification_check.status === 'approved') {
      res.json({ success: true, message: 'Phone verified!' });
    } else {
      res.json({ success: false, message: 'Incorrect code' });
    }
  } catch (err) {
    console.error("Twilio error:", err);
    res.status(500).json({ error: err.message });
  }
});

// -----------------------------
// Serve HTML pages
// -----------------------------
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/verify.html', (req, res) =>
  res.sendFile(path.join(__dirname, 'verify.html'))
);

app.listen(5000, () => console.log('Server running on port 5000'));