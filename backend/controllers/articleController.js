import Article from "../models/Article.js";

// ✅ 1. CREATE or UPDATE Article
export const createArticle = async (req, res) => {
  try {
    const { title, content, sourceUrl, isGenerated } = req.body;
    console.log("📥 Processing article:", title);

    const article = await Article.findOneAndUpdate(
      { sourceUrl: sourceUrl }, 
      { 
        title, 
        content, 
        sourceUrl, 
        isGenerated,
        updatedAt: new Date() 
      },
      { 
        new: true,    
        upsert: true, 
        setDefaultsOnInsert: true 
      }
    );

    console.log("✅ Saved/Updated in DB:", article.title);
    res.json(article);
  } catch (error) {
    console.error("❌ Error saving article:", error.message);
    res.status(500).json({ error: error.message });
  }
};

// ✅ 2. GET ALL Articles
export const getArticles = async (req, res) => {
  try {
    const articles = await Article.find();
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 👇 3. ADD THIS FUNCTION (This was missing!)
export const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }
    res.json(article);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ 4. UPDATE Article (Phase 2 Requirement)
export const updateArticle = async (req, res) => {
  try {
    const { content, isGenerated, references } = req.body;
    
    // Find by ID and update specific fields
    const updatedArticle = await Article.findByIdAndUpdate(
      req.params.id,
      { 
        content,       // The new AI-written content
        isGenerated,   // Set to true
        references,    // Array of source URLs
        updatedAt: new Date()
      },
      { new: true } // Return the updated document
    );

    if (!updatedArticle) return res.status(404).json({ message: "Article not found" });

    res.json(updatedArticle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};