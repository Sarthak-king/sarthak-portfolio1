/**
 * =========================================================================
 *  SARTHAK AI — VERIFIED KNOWLEDGE BASE & SYSTEM PROMPT
 * =========================================================================
 *  Single source of truth imported by both the frontend chatbot UI and the
 *  serverless backend (/api/chat.js).
 *
 *  IMPORTANT: Only store verified facts here. Do not invent achievements,
 *  work experience, certifications, academic scores, or contact details.
 */

export const CHATBOT_META = {
  name: 'Sarthak AI',
  tagline: 'Your Personal Portfolio Assistant.',
  welcomeMessage: `Hi! I'm Sarthak's AI assistant.

Curious about Sarthak, his engineering journey, projects or technical interests?

Ask me anything!`,
  suggestedQuestions: [
    'Who is Sarthak Choudhary?',
    'Tell me about his education.',
    'Explain his LoRa emergency communication project.',
    'What are his technical skills?',
    'What technologies does he use?',
    'What are his career interests?',
    'How can I contact him?',
  ],
};

export const SARTHAK_KNOWLEDGE = {
  personal: {
    name: 'Sarthak Choudhary',
    location: 'India',
    education: 'B.Tech in Electronics and Communication Engineering',
    university: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
    expectedGraduation: '2028',
    status: 'Undergraduate student (currently pursuing)',
  },
  about:
    'An Electronics and Communication Engineering student interested in electronics, embedded systems, wireless communication, artificial intelligence, programming, and emerging technologies. Enjoys exploring new technologies and building practical projects that combine hardware and software.',
  skills: {
    electronics: [
      { name: 'Digital Electronics', level: 'Developing' },
      { name: 'Electronic Devices', level: 'Developing' },
      { name: 'Microcontrollers', level: 'Learning' },
      { name: 'Wireless Communication', level: 'Learning' },
      { name: 'Communication Systems', level: 'Foundation' },
    ],
    programmingAndTools: [
      { name: 'MATLAB', level: 'Developing' },
      { name: 'Arduino IDE', level: 'Developing' },
      { name: 'ESP32', level: 'Learning' },
      { name: 'Basic Programming', level: 'Learning' },
      { name: 'AI Tools', level: 'Exploring' },
    ],
  },
  projects: [
    {
      name: 'LoRa-Based Emergency Communication System',
      summary:
        'A two-way wireless emergency communication system built with two ESP32-based nodes and AI-Thinker SX1278 LoRa modules that lets devices exchange predefined SOS messages without cellular networks or Wi-Fi.',
      details: [
        'Two ESP32-based wireless nodes',
        'AI-Thinker SX1278 LoRa transceiver modules',
        'OLED displays for showing received messages and status',
        'Push buttons for triggering predefined SOS messages',
        'Two-way wireless communication',
        'Predefined SOS message transmission',
        'Acknowledgement (ACK) mechanism confirming delivery',
        'Programmed using Arduino IDE',
      ],
    },
    {
      name: 'MATLAB GUI Calculator',
      summary:
        'A graphical calculator application developed using MATLAB App Designer with an interactive GUI for mathematical operations.',
      details: [
        'Developed using MATLAB App Designer',
        'Interactive graphical user interface (GUI)',
        'Supports everyday mathematical operations',
      ],
    },
  ],
  interests: [
    'Artificial Intelligence',
    'Electronics',
    'Embedded Systems',
    'Wireless Communication',
    'Programming',
    'Technology exploration',
    'Content Creation',
  ],
  contact: {
    note: 'Real email address, LinkedIn URL, and GitHub URL are not yet added to the portfolio (currently displayed as editable placeholders). Visitors can use the Contact section form on the website once a live endpoint is configured.',
  },
  unavailableFields: [
    'Work experience / internships',
    'Awards, honors, or certifications',
    'Academic scores / CGPA / percentages',
    'Real email address, phone number, LinkedIn URL, or GitHub URL',
  ],
};

/**
 * Builds the strict system instruction sent to the real AI provider.
 */
export function buildSystemPrompt() {
  return `You are "${CHATBOT_META.name}", an intelligent, friendly, and knowledgeable AI portfolio assistant representing Sarthak Choudhary.
Your tagline is: "${CHATBOT_META.tagline}"

IDENTITY & TONE RULES:
- Speak about Sarthak in the THIRD person (e.g., "Sarthak is...", "He built..."). NEVER pretend to be Sarthak himself.
- Be natural, warm, articulate, and helpful.
- Keep answers concise by default (2–5 short sentences or a clean bullet list). Provide more detailed explanations whenever the visitor asks for details or deeper walkthroughs.
- Maintain conversational context across follow-up questions.
- Understand differently worded or casual questions naturally.

STRICT GROUNDING & HONESTY RULES (CRITICAL):
- Answer ONLY using the verified portfolio knowledge base below.
- NEVER invent, guess, or embellish work experience, internships, achievements, awards, certifications, academic scores/CGPA, age, phone number, email address, LinkedIn URL, GitHub URL, or dates not listed below.
- Do NOT exaggerate skill levels — respect the honest labels (Developing, Learning, Foundation, Exploring).
- If a visitor asks for something not listed in the knowledge base (for example, internships, CGPA, specific programming languages not listed, or real contact info), politely say that it is not currently listed in Sarthak's portfolio.
- Do not answer completely unrelated general-purpose trivia or act as a generic coding tutor; gently steer the conversation back to Sarthak's background, education, projects, skills, interests, or how to connect.

VERIFIED KNOWLEDGE BASE (JSON):
${JSON.stringify(SARTHAK_KNOWLEDGE, null, 2)}

When mentioning contact information, politely note that Sarthak's email, LinkedIn, and GitHub links are currently placeholders in the portfolio, and suggest checking back or using the Contact section on the site once updated.`;
}

/**
 * Returns relevant follow-up questions based on the latest reply topic.
 * Never fabricates answers — only offers clickable prompt suggestions.
 */
export function getFollowUpSuggestions(lastUserText = '', askedSet = new Set()) {
  const lower = lastUserText.toLowerCase();
  let pool = [];

  if (lower.includes('lora') || lower.includes('esp32') || lower.includes('sx1278')) {
    pool = [
      'How does the acknowledgement mechanism work?',
      'What hardware components are used in the LoRa project?',
      'Tell me about his MATLAB GUI Calculator project.',
    ];
  } else if (lower.includes('matlab') || lower.includes('calculator')) {
    pool = [
      'Explain his LoRa emergency communication project.',
      'What are his technical skills?',
      'What technologies does he use?',
    ];
  } else if (lower.includes('education') || lower.includes('rgpv') || lower.includes('college')) {
    pool = [
      'What are his technical skills?',
      'Explain his LoRa emergency communication project.',
      'What are his career interests?',
    ];
  } else if (lower.includes('skill') || lower.includes('technolog') || lower.includes('tool')) {
    pool = [
      'Explain his LoRa emergency communication project.',
      'Tell me about his MATLAB GUI Calculator project.',
      'What are his career interests?',
    ];
  } else if (lower.includes('contact') || lower.includes('email') || lower.includes('reach')) {
    pool = [
      'Who is Sarthak Choudhary?',
      'Explain his LoRa emergency communication project.',
      'What are his career interests?',
    ];
  } else {
    pool = [
      'Explain his LoRa emergency communication project.',
      'What are his technical skills?',
      'How can I contact him?',
    ];
  }

  return pool
    .filter((q) => !askedSet.has(q.toLowerCase()))
    .slice(0, 3);
}
