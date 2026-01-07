// Question bank for the educational Tetris game
// Questions are organized by difficulty level

export interface Question {
  id: string;
  question: string;
  scenario?: string; // Optional scenario/context for the question
  options: string[];
  correctAnswer: number; // Index of correct option (0-3)
  category: string;
  difficulty: number; // 1-10, scales with game level
  explanation?: string;
}

// Sample question bank - customize these for your educational needs
export const QUESTION_BANK: Question[] = [
  // Easy Questions
  {
    id: "geo_1",
    question: "Which ocean is the largest?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 1,
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth, covering more than 30% of the planet's surface."
  },
  {
    id: "math_1",
    question: "What is 15 + 27?",
    options: ["41", "42", "43", "44"],
    correctAnswer: 1,
    category: "Mathematics",
    difficulty: 1,
    explanation: "15 + 27 = 42"
  },
  {
    id: "sci_1",
    question: "What planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    category: "Science",
    difficulty: 1,
    explanation: "Mars is called the Red Planet because of its reddish appearance caused by iron oxide (rust) on its surface."
  },
  {
    id: "hist_1",
    question: "In what year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2,
    category: "History",
    difficulty: 2,
    explanation: "World War II ended in 1945 with Japan's surrender in September."
  },
  {
    id: "geo_2",
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 1,
    explanation: "Paris is the capital and largest city of France."
  },
  
  // Medium Questions
  {
    id: "math_2",
    question: "What is 144 ÷ 12?",
    options: ["10", "11", "12", "13"],
    correctAnswer: 2,
    category: "Mathematics",
    difficulty: 3,
    explanation: "144 ÷ 12 = 12"
  },
  {
    id: "sci_2",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    category: "Science",
    difficulty: 3,
    explanation: "Au comes from the Latin word for gold, 'aurum'."
  },
  {
    id: "geo_3",
    question: "Which country has the longest coastline in the world?",
    options: ["Australia", "Russia", "Canada", "Indonesia"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 4,
    explanation: "Canada has the longest coastline in the world at over 202,000 kilometers."
  },
  {
    id: "hist_2",
    question: "Who was the first person to walk on the moon?",
    options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Yuri Gagarin"],
    correctAnswer: 1,
    category: "History",
    difficulty: 2,
    explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969."
  },
  {
    id: "sci_3",
    question: "How many bones are in the adult human body?",
    options: ["196", "206", "216", "226"],
    correctAnswer: 1,
    category: "Science",
    difficulty: 4,
    explanation: "An adult human has 206 bones. Babies are born with about 270 bones, but many fuse together as they grow."
  },
  
  // Medium-Hard Questions
  {
    id: "math_3",
    question: "If a product costs $80 and is on sale for 25% off, what is the sale price?",
    options: ["$55", "$60", "$65", "$70"],
    correctAnswer: 1,
    category: "Mathematics",
    difficulty: 5,
    explanation: "25% of $80 is $20, so $80 - $20 = $60"
  },
  {
    id: "geo_4",
    question: "What is the smallest country in the world by land area?",
    options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 5,
    explanation: "Vatican City is the smallest country in the world at just 0.17 square miles."
  },
  {
    id: "hist_3",
    question: "Which ancient wonder is the only one still standing?",
    options: ["Hanging Gardens of Babylon", "Colossus of Rhodes", "Great Pyramid of Giza", "Lighthouse of Alexandria"],
    correctAnswer: 2,
    category: "History",
    difficulty: 5,
    explanation: "The Great Pyramid of Giza is the oldest and only remaining wonder of the ancient world."
  },
  {
    id: "sci_4",
    question: "What is the speed of light in a vacuum?",
    options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "99,792 km/s"],
    correctAnswer: 0,
    category: "Science",
    difficulty: 6,
    explanation: "The speed of light in a vacuum is approximately 299,792 kilometers per second."
  },
  {
    id: "art_1",
    question: "Who painted the Mona Lisa?",
    options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"],
    correctAnswer: 1,
    category: "Art",
    difficulty: 2,
    explanation: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519."
  },
  
  // Hard Questions
  {
    id: "math_4",
    question: "A customer has a coupon for 20% off, and there's also a store-wide 10% discount. If an item costs $100, what's the final price if discounts are applied sequentially?",
    options: ["$70", "$72", "$75", "$80"],
    correctAnswer: 1,
    category: "Mathematics",
    difficulty: 7,
    explanation: "First 20% off $100 = $80. Then 10% off $80 = $72. Sequential discounts: $100 × 0.8 × 0.9 = $72"
  },
  {
    id: "sci_5",
    question: "What is the most abundant gas in Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"],
    correctAnswer: 2,
    category: "Science",
    difficulty: 6,
    explanation: "Nitrogen makes up about 78% of Earth's atmosphere, while oxygen is about 21%."
  },
  {
    id: "hist_4",
    question: "Which empire was ruled by Genghis Khan?",
    options: ["Ottoman Empire", "Roman Empire", "Mongol Empire", "Byzantine Empire"],
    correctAnswer: 2,
    category: "History",
    difficulty: 5,
    explanation: "Genghis Khan founded and ruled the Mongol Empire, which became the largest contiguous land empire in history."
  },
  {
    id: "geo_5",
    question: "What is the deepest point in Earth's oceans?",
    options: ["Puerto Rico Trench", "Java Trench", "Mariana Trench", "Tonga Trench"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 7,
    explanation: "The Mariana Trench is the deepest part of the ocean at approximately 36,000 feet deep."
  },
  {
    id: "lit_1",
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
    correctAnswer: 1,
    category: "Literature",
    difficulty: 2,
    explanation: "William Shakespeare wrote Romeo and Juliet around 1594-1596."
  },
  
  // Very Hard Questions
  {
    id: "math_5",
    question: "If sales increased by 50% from last year's $80,000, then decreased by 30% this year, what are current sales?",
    options: ["$84,000", "$90,000", "$98,000", "$100,000"],
    correctAnswer: 0,
    category: "Mathematics",
    difficulty: 9,
    explanation: "$80,000 × 1.5 = $120,000, then $120,000 × 0.7 = $84,000"
  },
  {
    id: "sci_6",
    question: "What is the hardest natural substance on Earth?",
    options: ["Diamond", "Graphene", "Tungsten", "Titanium"],
    correctAnswer: 0,
    category: "Science",
    difficulty: 6,
    explanation: "Diamond is the hardest naturally occurring substance on Earth, rating 10 on the Mohs hardness scale."
  },
  {
    id: "hist_5",
    question: "The fall of Constantinople in 1453 marked the end of which empire?",
    options: ["Roman Empire", "Byzantine Empire", "Ottoman Empire", "Persian Empire"],
    correctAnswer: 1,
    category: "History",
    difficulty: 8,
    explanation: "The fall of Constantinople in 1453 to the Ottoman Turks marked the end of the Byzantine Empire."
  },
  {
    id: "geo_6",
    question: "Which desert is the largest hot desert in the world?",
    options: ["Arabian Desert", "Gobi Desert", "Sahara Desert", "Kalahari Desert"],
    correctAnswer: 2,
    category: "Geography",
    difficulty: 6,
    explanation: "The Sahara Desert is the largest hot desert in the world, covering much of North Africa."
  },
  {
    id: "sci_7",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"],
    correctAnswer: 2,
    category: "Science",
    difficulty: 4,
    explanation: "Mitochondria are known as the powerhouse of the cell because they generate most of the cell's energy (ATP)."
  },
];

/**
 * Get random questions appropriate for the current game level
 * Returns 3 questions per level-up
 */
export function getQuestionsForLevel(level: number, count: number = 3): Question[] {
  // Filter questions that are appropriate for this level
  // Use questions that are at most 2 difficulty levels above current level
  const maxDifficulty = Math.min(level + 2, 10);
  const minDifficulty = Math.max(level - 1, 1);
  
  const suitableQuestions = QUESTION_BANK.filter(
    q => q.difficulty >= minDifficulty && q.difficulty <= maxDifficulty
  );
  
  // Shuffle and pick 'count' questions
  const shuffled = [...suitableQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

/**
 * Get a single random question that hasn't been asked yet
 */
export function getRandomQuestion(usedQuestionIds: string[]): Question {
  const availableQuestions = QUESTION_BANK.filter(
    q => !usedQuestionIds.includes(q.id)
  );
  
  if (availableQuestions.length === 0) {
    // If all questions have been used, reset and use all questions
    return QUESTION_BANK[Math.floor(Math.random() * QUESTION_BANK.length)];
  }
  
  return availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
}

/**
 * Calculate bonus points based on quiz performance
 */
export function calculateQuizBonus(
  correctAnswers: number,
  totalQuestions: number,
  level: number
): number {
  const baseBonus = 100;
  const levelMultiplier = level;
  const accuracyBonus = (correctAnswers / totalQuestions) * 2; // 0 to 2x multiplier
  
  return Math.floor(baseBonus * levelMultiplier * accuracyBonus);
}

/**
 * Calculate points for a single question based on speed
 * @param isCorrect - Whether the answer was correct
 * @param timeElapsed - Time taken to answer in seconds (max 30)
 * @returns Points to add (positive for correct, negative for incorrect)
 */
export function calculateQuestionPoints(isCorrect: boolean, timeElapsed: number): number {
  if (!isCorrect) {
    // Wrong answer loses 50 points
    return -50;
  }
  
  // Correct answer: base 100 points + speed bonus
  // Faster answers get more points (max 200 extra for answering in <5 seconds)
  const basePoints = 100;
  const timeLimit = 30;
  
  // Calculate speed bonus (0-200 points)
  // Answer in 0-5 seconds: +200 points
  // Answer in 5-15 seconds: +100 points  
  // Answer in 15-25 seconds: +50 points
  // Answer in 25-30 seconds: +0 points
  let speedBonus = 0;
  if (timeElapsed <= 5) {
    speedBonus = 200;
  } else if (timeElapsed <= 15) {
    speedBonus = 150 - ((timeElapsed - 5) * 5); // Decreases from 150 to 100
  } else if (timeElapsed <= 25) {
    speedBonus = 100 - ((timeElapsed - 15) * 5); // Decreases from 100 to 50
  } else {
    speedBonus = Math.max(0, 50 - ((timeElapsed - 25) * 10)); // Decreases from 50 to 0
  }
  
  return Math.floor(basePoints + speedBonus);
}
