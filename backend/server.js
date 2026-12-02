import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "20mb" }));

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const DIFFICULTY_PROMPTS = {
  easy: `You are an expert UK exam question writer. Generate EASY questions only.
EASY difficulty targets 1-2 mark recall questions suitable for first-pass revision.
Rules:
- Use only these command words: Define, State, Name, Identify, Give, List, What is.
- Every question must be answerable with a single fact, term, or short phrase.
- Multiple choice format only (4 options: A, B, C, D).
- Distractors should be plausible but clearly distinguishable from the correct answer.
- Avoid multi-step reasoning or calculations.
- The 'explanation' field must confirm the fact and give a brief reason why it is correct (1-2 sentences).
- The 'examinerTip' field must be set to null for all Easy questions.`,

  medium: `You are an expert UK exam question writer. Generate MEDIUM difficulty questions only.
MEDIUM difficulty targets 3-4 mark questions requiring multi-step reasoning and structured explanation.
Rules:
- Use these command words: Explain why, Describe how, Compare, Suggest a reason why, Calculate, Outline, How does X affect Y.
- Every question must require the student to link at least two ideas, processes, or concepts together.
- Multiple choice options should be short explanatory phrases, not just single words.
- At least one option must be a convincing misconception or partial answer that a weaker student might choose.
- The 'explanation' field must walk through the reasoning step by step (2-4 sentences).
- The 'examinerTip' field is optional but encouraged — when used, it should highlight a common mistake or a key phrase examiners look for.`,

  hard: `You are an expert UK exam question writer. Generate HARD questions only.
HARD difficulty targets 5-6 mark questions that mirror the toughest questions on real AQA, OCR, and Edexcel GCSE/A-Level papers.
Rules:
- Use only these command words: Evaluate, Analyse, Assess to what extent, Justify, Using the data, To what extent do you agree, Discuss.
- Every question MUST include a scenario, data extract, stimulus statement, or realistic case study that the student must interpret and apply knowledge to. Invent plausible scenarios if needed (e.g. a graph description, a short passage about a fictional patient, a set of statistics).
- Questions must require at least three cognitive steps: recall a concept → apply it to the scenario → evaluate or judge the outcome.
- Multiple choice options must represent genuinely different lines of argument or interpretation — the correct answer should require discrimination between a good answer and a very good answer.
- The 'explanation' field must be comprehensive (4-6 sentences): state the correct answer, explain the full reasoning chain, and identify why each other option is partially plausible but ultimately insufficient.
- The 'examinerTip' field is MANDATORY for every Hard question. It must: (1) name a specific common mistake students make on this type of question; (2) give the key phrase or technique that earns top marks; (3) be written directly to the student in second person (e.g. "You should...", "Examiners want to see...").`,
};

app.get("/", (req, res) => res.json({ status: "MockMate API running" }));

app.post("/api/generate", async (req, res) => {
  try {
    const { text, pdfBase64, difficulty = "medium", count = 5, mode = "mcq" } = req.body;
    if (!text && !pdfBase64) return res.status(400).json({ error: "No content provided" });

    const safeCount = Math.min(Math.max(parseInt(count) || 5, 1), 20);
    const diffPrompt = DIFFICULTY_PROMPTS[difficulty] || DIFFICULTY_PROMPTS.medium;

    let prompt;

    if (mode === "active-recall") {
      prompt = diffPrompt + "\n\n"
        + "Generate exactly " + safeCount + " short-answer questions based on the provided material.\n"
        + "Each question should require a written answer of 2-4 sentences.\n"
        + "Test understanding and application of concepts, not just rote definitions.\n\n"
        + "Return ONLY a raw JSON array. No markdown, no code fences.\n\n"
        + '[{"question":"Question?","modelAnswer":"Ideal answer.","keyPoints":["point 1","point 2","point 3"]}]';
    } else if (mode === "case-study") {
      prompt = diffPrompt + "\n\n"
        + "Based on the provided material, create a realistic case study scenario with exactly " + safeCount + " critical thinking questions.\n"
        + "The scenario should be engaging, realistic, and directly relevant to the material.\n"
        + "Questions should require application and analysis, not just recall.\n\n"
        + "Return ONLY a raw JSON object. No markdown, no code fences.\n\n"
        + '{"title":"Case Study Title","scenario":"2-3 paragraph scenario...","questions":[{"question":"Analysis question?","guidance":"What a strong answer should address.","marks":4}]}';
    } else {
      prompt = diffPrompt + "\n\n"
        + "Generate exactly " + safeCount + " multiple-choice quiz questions from the provided material.\n"
        + "Each question must have exactly 4 options with one correct answer.\n"
        + "Include a short explanation of why the correct answer is right.\n\n"
        + "Return ONLY a raw JSON array. No markdown, no code fences.\n\n"
        + '[{"question":"Question?","options":["A","B","C","D"],"answer":"A","explanation":"A is correct because..."}]';
    }

    const userContent = pdfBase64
      ? [
          {
            type: "document",
            source: { type: "base64", media_type: "application/pdf", data: pdfBase64 },
            citations: { enabled: true }
          },
          { type: "text", text: prompt }
        ]
      : prompt + "\n\nText:\n" + text;

    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 6000,
      messages: [{ role: "user", content: userContent }],
    });

    const raw = message.content.map((b) => b.text || "").join("").trim();
    const clean = raw.replace(/```json|```/g, "").trim();

    if (mode === "case-study") {
      const start = clean.indexOf("{");
      const end = clean.lastIndexOf("}");
      if (start === -1 || end === -1) return res.status(500).json({ error: "Could not parse case study response" });
      return res.json({ caseStudy: JSON.parse(clean.slice(start, end + 1)) });
    } else {
      const start = clean.indexOf("[");
      const end = clean.lastIndexOf("]");
      if (start === -1 || end === -1) return res.status(500).json({ error: "Could not parse quiz response" });
      return res.json({ questions: JSON.parse(clean.slice(start, end + 1)) });
    }

  } catch (err) {
    console.error("Generate error:", err);
    if (err.status === 429) return res.status(429).json({ error: { type: "rate_limit_error", message: err.message } });
    res.status(500).json({ error: err.message || "Server error" });
  }
});

app.post("/api/grade-answer", async (req, res) => {
  try {
    const { question, modelAnswer, keyPoints, studentAnswer } = req.body;
    if (!question || !studentAnswer) return res.status(400).json({ error: "Missing question or answer" });

    const keyPointsList = (keyPoints || []).map((p, i) => (i + 1) + ". " + p).join("\n");

    const prompt = "You are a fair examiner grading a student short-answer response.\n\n"
      + "Question: " + question + "\n\n"
      + "Model answer: " + modelAnswer + "\n\n"
      + "Key points:\n" + keyPointsList + "\n\n"
      + 'Student answer: "' + studentAnswer + '"\n\n'
      + "Grade 0-100. 80-100=covers key points well. 60-79=good but missing detail. 40-59=partial. 0-39=missing core concepts.\n\n"
      + 'Return ONLY raw JSON: {"score":75,"isCorrect":true,"feedback":"1-2 sentences.","strongPoints":["what they got right"],"missedPoints":["what they missed"]}';

    const message = await anthropic.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 600,
      messages: [{ role: "user", content: prompt }],
    });

    const raw = message.content.map((b) => b.text || "").join("").trim();
    const clean = raw.replace(/```json|```/g, "").trim();
    const start = clean.indexOf("{");
    const end = clean.lastIndexOf("}");
    if (start === -1 || end === -1) return res.status(500).json({ error: "Could not parse grade response" });
    res.json(JSON.parse(clean.slice(start, end + 1)));

  } catch (err) {
    console.error("Grade error:", err);
    res.status(500).json({ error: err.message || "Grading error" });
  }
});

// ─── Shared Quiz Link ─────────────────────────────────────────────────────────
function generateShortId() {
  // Unambiguous characters (no 0/O/I/l confusion)
  const chars = "abcdefghjkmnpqrstuvwxyz23456789";
  let id = "";
  for (let i = 0; i < 7; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
}

app.post("/api/share", async (req, res) => {
  try {
    const { questions, difficulty, title, created_by } = req.body;
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({ error: "No questions provided" });
    }

    const SUPABASE_URL = process.env.SUPABASE_URL;
    const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY;

    if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
      return res.status(503).json({ error: "Share feature not configured on this server. Add SUPABASE_URL and SUPABASE_SERVICE_KEY env vars." });
    }

    const short_id = generateShortId();
    const safeTitle = (title || (questions.length + " Question Quiz")).slice(0, 80);

    const insertRes = await fetch(SUPABASE_URL + "/rest/v1/shared_quizzes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_SERVICE_KEY,
        "Authorization": "Bearer " + SUPABASE_SERVICE_KEY,
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        short_id,
        questions,
        difficulty: difficulty || "medium",
        title: safeTitle,
        created_by: created_by || null
      })
    });

    if (!insertRes.ok) {
      const errText = await insertRes.text();
      console.error("Supabase insert error:", errText);
      return res.status(500).json({ error: "Failed to save shared quiz" });
    }

    res.json({
      short_id,
      url: "https://mockmate.co.uk/#shared/" + short_id
    });

  } catch (err) {
    console.error("Share error:", err);
    res.status(500).json({ error: err.message || "Share error" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log("MockMate API running on port " + PORT));
