
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import "dotenv/config";
import { ChatOpenAI } from "@langchain/openai";

export const model = new ChatGoogleGenerativeAI({
  model: "gemini-3.5-flash",
  temperature: 0,
  maxRetries: 2,
});



export const openAiModel = new ChatOpenAI({
  model: "openrouter/free",
  temperature: 0,
  maxRetries: 2,
  configuration: {
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
  },
});

