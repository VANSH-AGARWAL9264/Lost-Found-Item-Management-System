# Deployment Instructions & Submission Links

This project consists of a Node.js Express Backend and a React Vite Frontend. Below are the steps to deploy them.

## Final Submission Links (Copy to your Word Document)
- **GitHub Repository**: `[Paste your GitHub URL here]`
- **Backend Render URL**: `[Paste your Render Backend URL here]`
- **Frontend Render URL**: `[Paste your Render Frontend URL here]`

---

## 1. Deploying to GitHub
1. Create a new repository on your GitHub account.
2. Open your terminal in the `lost_and_found` project folder.
3. Initialize Git and push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Lost & Found System"
   git branch -M main
   git remote add origin <YOUR_GITHUB_REPO_URL>
   git push -u origin main
   ```

## 2. Deploying Backend to Render
1. Go to [Render.com](https://render.com) and log in.
2. Click **New +** and select **Web Service**.
3. Connect your GitHub account and select your newly created repository.
4. Setup parameters:
   - **Name**: `lost-and-found-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Click **Advanced** and add your Environment Variables:
   - `MONGO_URI`: `(Your MongoDB Atlas connection string)`
   - `JWT_SECRET`: `supersecretjwtkey123`
6. Click **Create Web Service**. Once deployed, Render will give you a backend URL (e.g., `https://lost-and-found-backend.onrender.com`).

## 3. Deploying Frontend to Render
1. **IMPORTANT FIRST STEP**: Open `frontend/src/pages/Login.jsx`, `Register.jsx`, and `Dashboard.jsx`. Find all instances of `http://localhost:5000` and replace them with your new Render Backend URL! Push this change to GitHub.
2. On Render Dashboard, click **New +** and select **Static Site**.
3. Connect the same GitHub repository.
4. Setup parameters:
   - **Name**: `lost-and-found-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
5. Click **Create Static Site**.
6. Once deployed, Render will provide your live frontend URL!
