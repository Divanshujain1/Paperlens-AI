import { analyzePaperWithAI } from "./src/lib/ai.js";
import dotenv from "dotenv";

dotenv.config();

async function run() {
  try {
    const res = await analyzePaperWithAI("Test Title", "Test content of a paper. We propose a new method for AI.");
    console.log("Success:", res);
  } catch (err) {
    console.error("Error:", err);
  }
}

run();
