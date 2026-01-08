// server.js
const express = require('express');
const fetch = require('node-fetch');
const app = express();
const PORT = 3005;

app.use(express.json());

// Enable CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  next();
});

app.post('/api/generate-pat', async (req, res) => {
  const { email, appId } = req.body;

  if (!email || !appId) {
    return res.status(400).json({ error: 'Email and appId are required' });
  }

  const allowedEmails = ['demo@tooljet.com', 'noaccess@tooljet.com', 'dev@tooljet.com'];
  if (!allowedEmails.includes(email)) {
    console.log('Triggering failure', allowedEmails);
    return res.status(403).json({ error: 'This email is not registered for the demo' });
  }

  try {
    const tooljetResponse = await fetch(
      `http://localhost:3000/api/ext/users/personal-access-token`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic <EXTERNAL_API_ACCESS_TOKEN>`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email: email,
          appId: appId,
          sessionExpiry: 60,
          patExpiry: 3600
        })
      }
    );

    if (!tooljetResponse.ok) {
      const errorData = await tooljetResponse.text();
      console.error('ToolJet API Error:', errorData);

      if (tooljetResponse.status === 403 || tooljetResponse.status === 404) {
        return res.status(403).json({ error: 'User does not have access to this application in ToolJet' });
      }

      throw new Error(`ToolJet API returned ${tooljetResponse.status}`);
    }

    const data = await tooljetResponse.json();
    return res.status(200).json({ embedUrl: data.redirectUrl });
  } catch (error) {
    console.error('Error generating PAT:', error);
    return res.status(500).json({ error: 'Failed to generate access token', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});