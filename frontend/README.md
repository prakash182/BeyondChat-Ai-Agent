# BeyondChats AI Agent & Content Improver

This project is a Full Stack AI application developed as an assignment for the **Full Stack Web Developer Intern** position at BeyondChats. 

It automates the process of scraping blog content, analyzing it against competitors (via Google Search simulation), and using an LLM (Llama 3 via Groq) to rewrite and improve the content. The results are displayed in a modern React dashboard.

## 🚀 Features

### Phase 1: Scraping & Storage
* **Automated Scraper:** Uses Puppeteer to scrape blog articles from [BeyondChats.com](https://beyondchats.com/blogs/).
* **Database:** Stores structured data (title, content, source URL) in MongoDB.
* **REST API:** Express.js backend provides CRUD operations for the articles.

### Phase 2: AI Content Intelligence
* **Competitor Analysis:** Simulates Google Search to find top-ranking competitor articles for the same topics.
* **AI Rewriting:** Uses **Groq SDK (Llama 3.1)** to rewrite the original articles, improving their quality based on competitor insights.
* **Data Enrichment:** Saves the new "AI Improved" version back to the database with citations.

### Phase 3: Interactive Frontend
* **React Dashboard:** Displays a list of Original vs. AI-Generated articles.
* **Smart Search:** Includes a dedicated AI Search page to query the knowledge base.
* **Responsive UI:** Clean, professional interface to view article details and sources.

---

## 🏗️ Architecture Diagram

[Scraper Script] ---> [Puppeteer] ---> [Target Website]
       |
       v
[Backend API] <-----> [MongoDB Database]
       ^
       | (Fetches Original -> Rewrites -> Saves New Version)
       v
[AI Rewriter Agent] (Node.js + Groq LLM)
       ^
       |
[React Frontend] (Displays Data & Search Interface)

🛠️ Tech Stack
Frontend: React.js, CSS3, Axios

Backend: Node.js, Express.js, CORS

Database: MongoDB (Mongoose)

AI/LLM: Groq SDK (Llama 3-8b-8192)

Scraping: Puppeteer

Search: Serper API / Custom Google Search Logic

Here is a comprehensive, professional README.md file tailored exactly to the project you have built. It covers all the requirements mentioned in the assignment PDF (Architecture diagram, Setup instructions, etc.).

Create a file named README.md in the root folder of your project and paste this content:

Markdown

# BeyondChats AI Agent & Content Improver

This project is a Full Stack AI application developed as an assignment for the **Full Stack Web Developer Intern** position at BeyondChats. 

It automates the process of scraping blog content, analyzing it against competitors (via Google Search simulation), and using an LLM (Llama 3 via Groq) to rewrite and improve the content. The results are displayed in a modern React dashboard.

## 🚀 Features

### Phase 1: Scraping & Storage
* **Automated Scraper:** Uses Puppeteer to scrape blog articles from [BeyondChats.com](https://beyondchats.com/blogs/).
* **Database:** Stores structured data (title, content, source URL) in MongoDB.
* **REST API:** Express.js backend provides CRUD operations for the articles.

### Phase 2: AI Content Intelligence
* **Competitor Analysis:** Simulates Google Search to find top-ranking competitor articles for the same topics.
* **AI Rewriting:** Uses **Groq SDK (Llama 3.1)** to rewrite the original articles, improving their quality based on competitor insights.
* **Data Enrichment:** Saves the new "AI Improved" version back to the database with citations.

### Phase 3: Interactive Frontend
* **React Dashboard:** Displays a list of Original vs. AI-Generated articles.
* **Smart Search:** Includes a dedicated AI Search page to query the knowledge base.
* **Responsive UI:** Clean, professional interface to view article details and sources.

---

## 🏗️ Architecture Diagram

[Scraper Script] ---> [Puppeteer] ---> [Target Website]
       |
       v
[Backend API] <-----> [MongoDB Database]
       ^
       | (Fetches Original -> Rewrites -> Saves New Version)
       v
[AI Rewriter Agent] (Node.js + Groq LLM)
       ^
       |
[React Frontend] (Displays Data & Search Interface)
🛠️ Tech Stack
Frontend: React.js, CSS3, Axios

Backend: Node.js, Express.js, CORS

Database: MongoDB (Mongoose)

AI/LLM: Groq SDK (Llama 3-8b-8192)

Scraping: Puppeteer

Search: Serper API / Custom Google Search Logic

⚙️ Local Setup Instructions
Follow these steps to get the project running on your local machine.

Prerequisites
Node.js installed (v16+)

MongoDB installed and running locally on port 27017

A free API Key from Groq Console

1. Backend Setup (Server)
The backend manages the database connection and serves APIs.
cd backend

# Install dependencies
npm install

# Create a .env file
echo "MONGO_URI=mongodb://localhost:27017/beyondchats" > .env
echo "PORT=5000" >> .env

# Start the server
node server.js

Server runs on: http://(https://beyondchats-api-9t1a.onrender.com)

2. Scraper & AI Agent Setup
This step populates your database with data.
cd scraper

# Install dependencies
npm install

# Create a .env file with your API keys
echo "GROQ_API_KEY=your_groq_api_key_here" > .env
# Optional: SERPER_API_KEY=your_serper_key_here

# Step A: Scrape original articles
node scrapeBeyondChats.js
# (Wait for "✅ SCRAPING COMPLETE" message)

# Step B: Run the AI Improver
node phase2_rewriter.js
# (This reads from DB, rewrites content, and saves back to DB)

3. Frontend Setup (UI)
The user interface to view and search the data.

cd frontend

# Install dependencies
npm install

# Start the React App
npm start
App runs on: http://localhost:3000

🔌 API Endpoints
Method,Endpoint,Description
GET,/api/articles,Fetch all articles (Original & AI Generated)
GET,/api/articles/:id,Fetch a single article by ID
POST,/api/articles,Create/Save a new article (Used by Scraper/AI)
GET,/api/ai-search?q=...,Search through the AI analysis content

📂 Project Structure

root/
├── backend/             # Express Server
│   ├── config/          # DB Connection
│   ├── routes/          # API Routes
│   └── server.js        # Entry Point
│
├── scraper/             # Automation Scripts
│   ├── scrapeBeyondChats.js  # Phase 1 Scraper
│   └── phase2_rewriter.js    # Phase 2 AI Agent
│
├── frontend/            # React Application
│   ├── src/
│   │   ├── pages/       # Home, ArticleDetails, AiSearch
│   │   └── App.js       # Main Component
│   └── public/
└── README.md            # Documentation

🎥 Live Demo / Screenshots
Home Page: Displays list of articles.
(screenshot: ./screenshots/HomePage.png)

Search Page: Allows querying the scraped knowledge base.
(screenshot: ./screenshots/search.png)



🤝 Contribution & License
This project is submitted by Prakash for the BeyondChats hiring assignment.