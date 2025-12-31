import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import articleRoutes from "./routes/articleRoutes.js";

// 1. NEW IMPORTS (For reading the AI files)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// 2. SETUP PATHS (To find the 'ai_analysis' folder)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ANALYSIS_DIR = path.join(__dirname, '..', 'scraper', 'ai_analysis');
// Your Existing Routes
app.use("/api/articles", articleRoutes);

// ---------------------------------------------------------
// 3. NEW ENDPOINT: Search the AI Results
// URL: http://https://beyondchats-api-9t1a.onrender.com/api/ai-search?q=chatbot
// ---------------------------------------------------------
app.get('/api/ai-search', (req, res) => {
    try {
        // Check if folder exists
        if (!fs.existsSync(ANALYSIS_DIR)) {
            return res.status(404).json({ message: "AI Analysis folder not found. Run Phase 2 first." });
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
  console.log("✅ AI Search Route: http://https://beyondchats-api-9t1a.onrender.com/api/ai-search?q=test");
});