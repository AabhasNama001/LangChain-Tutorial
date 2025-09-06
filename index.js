import { config } from "dotenv";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { PromptTemplate } from "@langchain/core/prompts";
config();

const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.0-flash",
  apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});

const promptTemplate = PromptTemplate.fromTemplate(
  `
    explain {topic} in very simple way like ELI5,
    make sure to include the core topics and avoid unnecessary
    jargo. Make the answer as concise as possible
    `
);

const chain = promptTemplate.pipe(model);
chain.invoke({ topic: "react.js" }).then((response) => {
  console.log(response.content);
});
