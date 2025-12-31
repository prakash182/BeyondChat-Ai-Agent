import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const rewriteArticle = async (original, ref1, ref2) => {
  const response = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{
      role: "user",
      content: `Rewrite this article using references:\n${original}\n${ref1}\n${ref2}`
    }]
  });

  return response.choices[0].message.content;
};
