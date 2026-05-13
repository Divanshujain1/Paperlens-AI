import dotenv from "dotenv";
dotenv.config();

import { analyzePaperWithAI } from "./src/lib/ai.js";

async function run() {
  try {
    const res = await analyzePaperWithAI(
      "Attention Is All You Need",
      "We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. Experiments on two machine translation tasks show these models to be superior in quality while being more parallelizable and requiring significantly less time to train."
    );
    console.log("\n✅ SUCCESS! Result preview:");
    console.log("Title:", res.summary?.title);
    console.log("Category:", res.summary?.category);
    console.log("OneLiner:", res.summary?.oneLiner);
  } catch (err) {
    console.error("\n❌ Error:", err);
  }
}

run();
