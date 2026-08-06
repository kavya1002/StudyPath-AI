
import { GoogleGenAI, Type } from "@google/genai";
import { EducationalLevel } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY
});
  }

  async generateStudySuite(content: string, level: EducationalLevel): Promise<string> {
    const systemInstruction = `Role: You are the core engine of "StudyPath AI," an elite educational architect specializing in Cognitive Load Theory.
Task: Analyze the provided input (text or lecture notes) and generate a structured study suite.
Educational Level: Adapt the complexity of definitions and explanations for a ${level}.

Output Requirements:
1. Executive Summary: A 3-bullet point "Big Picture" overview.
2. The "Sprinter" Notes: A table of the top 5 must-know concepts and their simplified definitions.
3. Active Recall Flashcards: Create 5 "Front/Back" style Q&A pairs. Focus on "Why" and "How," not just "What." Use a clear format like "Front: [Question] | Back: [Answer]".
4. The "Knowledge Gap" Quiz: Provide 3 multiple-choice questions with immediate feedback explanations for the correct answer.

Constraint: Use clear, professional, yet encouraging language. If the input is disorganized, logically restructure the concepts. Render all mathematical formulas in LaTeX (e.g., E=mc^2).
Format: Return the response in clean, beautiful Markdown for direct display in the web app.`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze the following content:\n\n${content}`,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      return response.text || "Failed to generate content.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      throw new Error("Failed to communicate with the study engine. Please check your connection.");
    }
  }
}
