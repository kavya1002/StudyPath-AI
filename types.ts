
export enum EducationalLevel {
  KID = "Explain like I'm 5",
  HIGH_SCHOOL = "High School Student",
  UNDERGRADUATE = "College Undergraduate",
  GRADUATE = "Graduate Student",
  MEDICAL = "Medical Student",
  EXPERT = "Expert / Researcher"
}

export interface FlashcardData {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StudySuite {
  summary: string[];
  sprinterNotes: { concept: string; definition: string }[];
  flashcards: FlashcardData[];
  quiz: QuizQuestion[];
  rawMarkdown: string;
}
