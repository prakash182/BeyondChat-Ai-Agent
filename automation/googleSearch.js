import puppeteer from "puppeteer";

export const googleSearch = async (query) => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(`https://www.google.com/search?q=${query}`);

  const links = await page.$$eval("a", els =>
    els.map(e => e.href).filter(h => h.startsWith("http")).slice(0, 2)
  );

  await browser.close();
  return links;
};
