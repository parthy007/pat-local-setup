# ToolJet Embed App Setup

## Setup Instructions

1. **Set Your ToolJet App ID**
   - In `dashboard.html`, replace `<APP_ID>` with your actual ToolJet App ID:
     ```js
     const APP_ID = '<YOUR_TOOLJET_APP_ID>';
     ```

2. **Configure Ports**
   - By default, the Express backend runs on port `3005`.
   - The ToolJet server should run on port `3000` (or update the backend URL in `server.js` if different).

3. **Run ToolJet Server**
   - Make sure your ToolJet server is running and accessible at:
     ```
     http://localhost:3000/api/ext/users/personal-access-token
     ```

4. **Set External API Access Token**
   - In `server.js`, replace `<EXTERNAL_API_ACCESS_TOKEN>` with your actual ToolJet external API access token:
     ```js
     'Authorization': `Basic <EXTERNAL_API_ACCESS_TOKEN>`
     ```

5. **Start the Backend**
   ```sh
   node server.js
   ```

6. **Access the App**
   - Open `dashboard.html` in your browser.
   - The backend will proxy requests and return the ToolJet embed URL for authorized users.

---

**Note:**
- Only emails in the `allowedEmails` array in `server.js` will be able to generate a PAT.
- If you change ports, update both `dashboard.html` and `server.js` accordingly.
