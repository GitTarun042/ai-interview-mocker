import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req) {
  try {
    const { jobPosition, jobDescription, experienceLevel } = await req.json();

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const prompt = `
      You are an AI interviewer for a ${jobPosition} position.
      The candidate has ${experienceLevel} years of experience.
      The job description is: ${jobDescription}.
      Generate five realistic and varied interview questions.
    `;

    const result = await model.generateContent(prompt);
    const output = result.response.text();

    return Response.json({ questions: output });
  } catch (error) {
    console.error("Error generating interview questions:", error);
    return Response.json({ error: error.message }, { status: 500 });
  }
}
