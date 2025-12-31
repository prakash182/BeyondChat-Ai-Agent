import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

// 1. Setup the output folder for the AI Agent
const OUTPUT_DIR = "./scraped_data";
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR);
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function scrapeAndSave() {
  console.log("🚀 Starting Scraper (Saving to ./scraped_data)");

  const browser = await puppeteer.launch({
    headless: false, 
    defaultViewport: null,
  });

  const getLinksFromPage = async (pageNumber) => {
    const pageUrl = `https://beyondchats.com/blogs/page/${pageNumber}/`;
    console.log(`\n🔍 Scraping links from: Page ${pageNumber}`);
    
    const page = await browser.newPage();
    try {
        await page.goto(pageUrl, { waitUntil: "domcontentloaded", timeout: 60000 });
        await delay(2000); 

        const links = await page.evaluate((pNum) => {
            const data = [];
            const cards = document.querySelectorAll("article, div.post, div.blog-post, div.entry-content, div.card");

            if (cards.length > 0) {
                cards.forEach(card => {
                    const hElement = card.querySelector("h2, h3");
                    const aElement = card.querySelector("a");
                    
                    if (hElement && aElement) {
                        const title = hElement.innerText.trim();
                        const link = aElement.href;
                        if (title.length > 15 && link.includes("/blogs/")) {
                             data.push({ title, link, originPage: pNum });
                        }
                    }
                });
            } else {
                // Fallback Strategy
                const elements = document.querySelectorAll("h2, h3");
                elements.forEach(el => {
                    const title = el.innerText.trim();
                    const linkElement = el.querySelector("a") || el.closest("a");
                    if (!linkElement) return;

                    const parent = el.closest("div");
                    const hasExcerpt = parent ? parent.querySelector("p") : false;

                    if (title.length > 15 && linkElement.href.includes("/blogs/") && hasExcerpt) {
                        data.push({ title, link: linkElement.href, originPage: pNum });
                    }
                });
            }
            return data;
        }, pageNumber);
        
        console.log(`Found ${links.length} VALID articles on Page ${pageNumber}`);
        return links;
    } catch (error) {
        console.log(`Could not load Page ${pageNumber}: ${error.message}`);
        return [];
    } finally {
        await page.close();
    }
  };

  // 2. Get articles from Page 14 & 15
  const list14 = await getLinksFromPage(14);
  const list15 = await getLinksFromPage(15);

  const combinedList = [...list14, ...list15];
  const uniqueList = Array.from(new Map(combinedList.map(a => [a.title, a])).values());
  
  // Get the last 5
  const finalArticles = uniqueList.slice(-5);

  console.log("\n------------------------------------------------");
  console.log(`TARGET ARTICLES (Bottom 5):`);
  finalArticles.forEach((a, i) => console.log(`${i+1}. [Page ${a.originPage}] ${a.title}`));
  console.log("------------------------------------------------\n");

  if (finalArticles.length === 0) {
      console.log("❌ No articles found.");
      await browser.close();
      return;
  }

  // --- STEP 2: SCRAPE CONTENT & SAVE TO FILE ---
  for (const art of finalArticles) {
    let articlePage; 
    try {
        console.log(`Processing: ${art.title}`);
        articlePage = await browser.newPage();
        
        await articlePage.goto(art.link, { waitUntil: "domcontentloaded", timeout: 60000 });
        await delay(1000);

        const content = await articlePage.evaluate(() => {
            const contentDiv = document.querySelector('.entry-content') || 
                               document.querySelector('.post-content') || 
                               document.querySelector('.blog_post_text');

            if (contentDiv) return contentDiv.innerText.trim();

            const allArticles = document.querySelectorAll('article, div.content');
            let bestMatch = "";
            allArticles.forEach(el => {
                const text = el.innerText.trim();
                if (text.length > bestMatch.length) bestMatch = text;
            });

            return bestMatch || document.body.innerText.trim();
        });

        // 3. Save to JSON File (Crucial Step for AI Agent)
        const safeTitle = art.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const fileName = `article_${safeTitle}.json`;
        const filePath = path.join(OUTPUT_DIR, fileName);

        const fileData = {
          url: art.link,
          title: art.title,
          text: content
        };

        fs.writeFileSync(filePath, JSON.stringify(fileData, null, 2));
        console.log(`✅ Saved to file: ${fileName}`);

    } catch (err) {
        console.error(`❌ Error on ${art.title}:`, err.message);
    } finally {
        if (articlePage) await articlePage.close();
    }
  }

  await browser.close();
  console.log("✅ SCRAPING COMPLETE. Now run 'node phase2_ai_agent.js'");
}

scrapeAndSave();