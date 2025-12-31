import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import articleRoutes from "./routes/articleRoutes.js";

// 1. Imports for reading files
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
connectDB();

const app = express();

// 2. FIXED CORS (Allow Vercel to talk to Render)
app.use(cors({
    origin: "*", 
    credentials: true
}));

app.use(express.json());

// 3. FIXED PATH (Now looks inside the backend folder)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Changed from '..' to current directory because we moved the folder
const ANALYSIS_DIR = path.join(__dirname, 'ai_analysis'); 

// Your Existing Routes
app.use("/api/articles", articleRoutes);

// ---------------------------------------------------------
// 4. API Endpoint
// ---------------------------------------------------------
app.get('/api/ai-search', (req, res) => {
    try {
        console.log("Searching in:", ANALYSIS_DIR); // Debug log

        // Check if folder exists
        if (!fs.existsSync(ANALYSIS_DIR)) {
            return res.status(404).json({ 
                message: "AI Analysis folder not found. Did you move the folder into 'backend'?" 
            });
        }

        // Read all files
        const files = fs.readdirSync(ANALYSIS_DIR).filter(file => file.endsWith('.json'));
        
        // Load data into memory
        const allData = files.map(file => {
            const filePath = path.join(ANALYSIS_DIR, file);
            return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        });

        // Filter based on query 'q'
        const query = (req.query.q || '').toLowerCase();
        
        const results = allData.filter(item => {
            const content = (item.analysis || '').toLowerCase();
            const title = (item.source_url || '').toLowerCase();
            return content.includes(query) || title.includes(query);
        });

        res.json({
            count: results.length,
            results: results
        });

    } catch (error) {
        console.error("Search Error:", error);
        res.status(500).json({ message: "Server Error loading AI files" });
    }
});
// ---------------------------------------------------------

app.listen(5000, () => {
  console.log("Server running on port 5000");
  // Fixed typo in URL below
  console.log("✅ AI Search Route: https://beyondchats-api-9t1a.onrender.com/api/ai-search?q=test");
});