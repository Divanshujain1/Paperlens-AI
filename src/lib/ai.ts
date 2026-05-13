const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1/chat/completions";

export async function analyzePaperWithAI(title: string, content: string) {
  const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
  if (!OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is not set in environment variables.");
  }
  const prompt = `
You are an expert AI research assistant, highly acclaimed for your ability to explain complex academic papers with incredible creativity, clarity, and depth. You decode dense jargon into beautifully crafted, beginner-friendly narratives that captivate students, junior engineers, and curious minds.

Analyze the following paper and return a beautifully structured JSON explanation. Make the analysis insightful, engaging, and practically applicable.


Paper Title: ${title}
Content:
${content.substring(0, 30000)}

Return ONLY a JSON object with this exact structure:
{
  "summary": {
    "title": "Full title of the paper",
    "authors": "Authors list (e.g., Vaswani et al., 2017)",
    "category": "Broad category (e.g., Machine Learning, NLP, Computer Vision)",
    "difficulty": "Beginner, Intermediate, or Advanced",
    "oneLiner": "A single, engaging sentence explaining the paper's core contribution",
    "problem": "What problem was the paper trying to solve? Explain it simply.",
    "method": "How did they solve it? Explain the methodology simply."
  },
  "concepts": [
    "Concept 1", "Concept 2", "Concept 3", "Concept 4"
  ],
  "math": {
    "equation": "The most important mathematical equation or architecture block from the paper.",
    "meaning": "What this equation or block fundamentally calculates or achieves.",
    "symbols": [
      { "sym": "Symbol/Term", "label": "Plain English explanation of what this represents" }
    ],
    "steps": [
      "Step 1 of how this math/architecture works",
      "Step 2",
      "Step 3"
    ],
    "human": "An intuitive, real-world analogy to explain this math/concept."
  },
  "mindMap": {
    "nodes": [
      { "id": "root", "label": "Main Concept", "type": "root" },
      { "id": "node1", "label": "Sub Concept 1", "type": "component" },
      { "id": "node2", "label": "Sub Concept 2", "type": "component" }
    ],
    "edges": [
      { "source": "root", "target": "node1" },
      { "source": "root", "target": "node2" }
    ]
  },
  "learningCards": [
    {
      "icon": "HelpCircle",
      "color": "amber",
      "question": "What problem does this paper solve?",
      "answer": "Clear, concise answer."
    },
    {
      "icon": "Lightbulb",
      "color": "orange",
      "question": "What is the main idea?",
      "answer": "Clear, concise answer."
    },
    {
      "icon": "Cpu",
      "color": "rose",
      "question": "Why does the method work?",
      "answer": "Clear, concise answer."
    },
    {
      "icon": "MapPin",
      "color": "emerald",
      "question": "Where can this be applied?",
      "answer": "Clear, concise answer."
    },
    {
      "icon": "GraduationCap",
      "color": "violet",
      "question": "What should I learn next?",
      "answer": "Clear, concise answer."
    }
  ],
  "relatedTopics": [
    { "label": "Topic 1", "url": "https://arxiv.org/search/?query=Topic+1" },
    { "label": "Topic 2", "url": "https://arxiv.org/search/?query=Topic+2" }
  ]
}

Ensure the output is strictly valid JSON. Do NOT include markdown formatting or backticks around the JSON. Keep explanations beginner-friendly. If there is no explicit math, create a conceptual architecture representation instead of an equation. Fill all fields with real content from the paper — do not use placeholder text.
`;

  console.log(`[AI] Calling OpenRouter (gemini-2.0-flash) for: ${title.substring(0, 50)}...`);
  const start = Date.now();

  const response = await fetch(OPENROUTER_BASE_URL, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "HTTP-Referer": "https://paperlens.ai",
      "X-Title": "PaperLens AI",
    },
    body: JSON.stringify({
      model: "google/gemini-2.0-flash-lite-001",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      response_format: { type: "json_object" },
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`[AI] OpenRouter error ${response.status}:`, errorBody);
    throw new Error(`OpenRouter API error ${response.status}: ${errorBody}`);
  }

  const data = await response.json();
  console.log(`[AI] OpenRouter responded in ${((Date.now() - start) / 1000).toFixed(1)}s`);

  let responseText = data.choices?.[0]?.message?.content;

  if (!responseText) {
    throw new Error("OpenRouter returned an empty response.");
  }

  // Clean up markdown fences if the model included them anyway
  if (responseText.includes("```json")) {
    responseText = responseText.split("```json")[1].split("```")[0];
  } else if (responseText.includes("```")) {
    responseText = responseText.split("```")[1].split("```")[0];
  }

  try {
    return JSON.parse(responseText.trim());
  } catch (parseError) {
    console.error("[AI] Failed to parse JSON response:", responseText.substring(0, 500));
    throw new Error("AI returned invalid JSON. Please try again.");
  }
}
