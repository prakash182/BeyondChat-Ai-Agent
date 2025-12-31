import axios from "axios";
import { googleSearch } from "./googleSearch.js";
import { scrapeContent } from "./scrapeReference.js";
import { rewriteArticle } from "./llmService.js";

const run = async () => {
  const { data: articles } = await axios.get("http://localhost:5000/api/articles");

  for (let article of articles) {
    if (article.isGenerated) continue;

    const links = await googleSearch(article.title);
    const ref1 = await scrapeContent(links[0]);
    const ref2 = await scrapeContent(links[1]);

    const newContent = await rewriteArticle(article.content, ref1, ref2);

    await axios.post("http://localhost:5000/api/articles", {
      title: article.title,
      content: newContent,
      references: links,
      isGenerated: true
    });
  }
};

run();
