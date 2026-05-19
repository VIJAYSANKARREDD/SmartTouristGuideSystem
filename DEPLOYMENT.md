# 🚀 Deploying the Smart Tourist Guide System

This guide outlines the step-by-step process to deploy your full-stack **Smart Tourist Guide System** application to a production environment. 

Since your project uses a **Node.js Express backend** that directly serves the **frontend static HTML/CSS/JS files** and connects to a **MySQL database**, the easiest, most reliable, and 100% free hosting architecture is:
1. 🌐 **Render** for hosting the Node.js application (Backend + Frontend static assets).
2. 🗄️ **Clever Cloud** or **Aiven** for hosting a free MySQL database.
3. ⚡ **Local Tunneling** for rapid, temporary sharing/testing without cloud setups.

---

## 🛠️ Step 1: Export Your Local Database

Before deploying to the cloud, you need to export your existing database structure and initial data (cities, hotels, restaurants, tourist places) from your local MySQL instance.

1. Open a terminal on your computer.
2. Run the following command to export the database to a file called `backup.sql`:
   ```bash
   mysqldump -u root -p smart_tourist_guide > backup.sql
   ```
   *(When prompted, enter your local MySQL password: `VIJAYREDDY`)*

---

## 🗄️ Step 2: Set Up a Free Cloud MySQL Database

We will host your MySQL database in the cloud so your deployed application can connect to it.

### Option A: Clever Cloud (Recommended & Easiest)
1. Go to [Clever Cloud](https://www.clever-cloud.com/) and register for a free account.
2. Go to your Console and click **Create** > **an add-on**.
3. Choose **MySQL** from the list of database types.
4. Select the **Dev / Free** plan (which gives you 10MB of storage—perfect for this application) and click **Next**.
5. Once created, click on your MySQL Add-on. Under **Information**, you will find your connection credentials:
   - **Host** (e.g., `buceg4...mysql.services.clever-cloud.com`)
   - **Database Name** (e.g., `buceg4...`)
   - **User** (e.g., `u820...`)
   - **Password** (e.g., `h42N...`)
   - **Port** (`3306`)
   - **Connection URI** (e.g., `mysql://user:pass@host/db`)

### Option B: Aiven MySQL
1. Go to [Aiven](https://aiven.io/) and create a free account.
2. Create a new service and select **MySQL**.
3. Choose the **Free Plan** and select your closest cloud region (e.g. AWS or Google Cloud).
4. Once the database is running, copy the connection details or the connection URI.

---

## 📥 Step 3: Import Your Data to the Cloud Database

Now, import the database structure and data you exported in Step 1 into your new cloud database.

Run this command in your local terminal:
```bash
mysql -h <CLOUD_HOST> -P 3306 -u <CLOUD_USER> -p <DATABASE_NAME> < backup.sql
```
*Replace `<CLOUD_HOST>`, `<CLOUD_USER>`, and `<DATABASE_NAME>` with the credentials copied from your cloud provider (e.g., Clever Cloud).* Enter the cloud password when prompted.

---

## 🌐 Step 4: Deploy the App to Render (Free)

Since the Express backend in `backend/server.js` serves both the API endpoints and the static HTML files from the root directory, you can deploy the entire app to Render as a single Node.js Web Service!

### 1. Initialize Git & Push to GitHub
Render pulls code directly from a GitHub repository. If your project is not already on GitHub:
1. Initialize git in your project root:
   ```bash
   git init
   git add .
   git commit -m "Initialize Smart Tourist Guide System"
   ```
2. Create a new repository on GitHub and push your local repository:
   ```bash
   git remote add origin <your-github-repo-url>
   git branch -M main
   git push -u origin main
   ```

### 2. Create a Render Web Service
1. Go to [Render](https://render.com/) and create a free account.
2. In the Render Dashboard, click **New +** and select **Web Service**.
3. Connect your GitHub account and select your `SmartTouristGuideSystem` repository.
4. Configure the Web Service settings:
   - **Name**: `smart-tourist-guide` (or any custom name)
   - **Region**: Select a region close to your target audience.
   - **Branch**: `main`
   - **Root Directory**: *(Leave blank)*
   - **Runtime**: `Node`
   - **Build Command**: `npm install && cd backend && npm install`
   - **Start Command**: `node backend/server.js`

### 3. Add Environment Variables
Scroll down to the **Environment** section on Render, click **Add Environment Variable**, and add your cloud database credentials:

| Key | Value | Description |
| :--- | :--- | :--- |
| `DATABASE_URL` | `mysql://user:password@host:3306/db_name` | The full MySQL connection string from Clever Cloud/Aiven (Recommended) |
| *OR* `DB_HOST` | `your-cloud-db-host` | Individual Database Host |
| *OR* `DB_USER` | `your-cloud-db-user` | Database Username |
| *OR* `DB_PASSWORD` | `your-cloud-db-password` | Database Password |
| *OR* `DB_NAME` | `your-cloud-db-name` | Database Name |
| `PORT` | `10000` *(Render sets this automatically)* | Port the server listens on |

### 4. Deploy!
Click **Create Web Service**. Render will automatically clone your repository, build dependencies, spin up the Node.js server, and give you a public URL (like `https://smart-tourist-guide.onrender.com`).

---

## ⚡ Step 5: Rapid Local Tunneling (For Demos & Testing)

If you only want a temporary, instant public link to share your app (e.g. for showing a demo to a client, teacher, or running it on a mobile device) without setting up cloud databases, you can tunnel your local server!

We recommend **Localtunnel** (`lt`), which is extremely fast and has 100% uptime with zero configurations:

1. Ensure your local server is running on port 5000:
   - Open a terminal in `backend` folder and run `npm run dev`.
2. Open a **new, separate terminal** in the root project folder.
3. Run the following command to create a secure tunnel:
   ```bash
   npx localtunnel --port 5000
   ```
4. It will immediately output a URL like `https://gorgeous-beaches-flow.loca.lt`.
5. Open that URL in your browser or on your phone! 

> [!TIP]
> If Localtunnel asks for a "tunnel password" or "Bypass Password", enter your public IP address. You can find it by going to [whatsmyip.org](https://www.whatsmyip.org/) or running `curl ifconfig.me` in your terminal.

---

## 🛡️ Verification Checklist

Once deployed, make sure to check:
1. **Login & Registration**: Register a new user (`@gmail.com`) and ensure they can log in successfully.
2. **Trip Planner**: Try creating a new trip. The app should connect to your database, load cities, compute budget types, calculate eco-levels/carbon footprint, and output the detailed plan.
3. **Trip History**: Go to the Trip History page and verify that your created trip details are retrieved perfectly from the cloud database.
4. **Destinations**: View the Destinations page and ensure all real-world images and reviews are loaded. Add a rating and submit a review to verify database write capabilities.

---
*Created with ❤️ by Antigravity AI Coding Assistant.*
