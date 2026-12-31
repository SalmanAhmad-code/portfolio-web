export interface SelectedProject {
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  url: string;
  context: string;
  implementation: string;
  focus: string;
}

export const selectedWork: SelectedProject[] = [
  {
    id: "huddleai",
    name: "HuddleAI",
    category: "REALTIME COLLABORATION",
    headline: "Meet, collaborate, and leave with a plan.",
    description: "A collaboration platform combining WebRTC video calls, screen sharing, live chat, and AI-generated meeting notes with actionable tasks.",
    image: "/images/huddleai.webp",
    imageAlt: "HuddleAI landing page introducing video calls, team chat, and AI meeting notes",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Socket.io",
      "WebRTC",
      "Supabase",
      "Python",
      "Groq API"
    ],
    url: "https://huddleai-src-plum.vercel.app/",
    context: "A personal project built to keep team conversations, meeting notes, and follow-up tasks in one place. AI processing in the live demo depends on a locally running worker.",
    implementation: "Built a React frontend, Node.js signaling server, and Python AI worker. Integrated Supabase authentication, realtime data, and recording storage, plus Whisper transcription and LLM-generated action items.",
    focus: "Mixing local and remote audio in the browser, coordinating WebRTC negotiation, and persisting editable tasks with participant-based access controls and Slack/Discord webhook sync."
  },
  {
    id: "comsatshub",
    name: "ComsatsHub",
    category: "STUDENT PLATFORM",
    headline: "One place for campus life.",
    description:
      "A community portal bringing COMSATS student resources and information together in one responsive web application.",
    image: "/images/comsatshub.webp",
    imageAlt: "ComsatsHub interface",
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    url: "https://comsatshub.me",
    context:
      "Built for the COMSATS student community, with a central place to explore campus resources. 316 student profiles as of 28 December 2026.",
    implementation:
      "Developed the web interface and integrated Supabase for authentication and application data.",
    focus:
      "Connecting a responsive interface with persistent data and account flows.",
  },
  {
    id: "kwc",
    name: "KWC Construction",
    category: "CLIENT PROJECT · HEADSTARTER FINAL",
    headline: "A digital home for a construction business.",
    description:
      "A company website presenting construction projects, with an AI-powered quotation feature using Gemini.",
    image: "/images/kwc.webp",
    imageAlt: "KWC Construction website interface",
    stack: ["Next.js", "Tailwind CSS", "Gemini API"],
    url: "https://kwcconstruction.net",
    context:
      "My final project for the Headstarter AI fellowship, built for a real construction-business client: a website to introduce their work and services.",
    implementation:
      "Built the website interface and integrated Gemini into the quotation experience.",
    focus:
      "Combining business information with a practical AI-assisted feature.",
  },
  {
    id: "gameflip",
    name: "GameFlip",
    category: "HEADSTARTER FELLOWSHIP PROJECT",
    headline: "Turn gaming knowledge into flashcards.",
    description:
      "An AI flashcard application combining generation, user accounts, subscriptions, and a leaderboard.",
    image: "/images/gameflip.webp",
    imageAlt: "GameFlip gaming flashcard application interface",
    stack: ["Next.js", "OpenAI API", "Clerk", "Firebase", "Stripe"],
    url: "https://game-flip.vercel.app/",
    context:
      "Built during the Headstarter AI fellowship, exploring AI-generated learning material for gaming topics.",
    implementation:
      "Worked on the application interface and integrations for AI generation, authentication, and subscriptions.",
    focus: "Bringing multiple services together in a coherent user experience.",
  },
];
