import { personal } from "./personal";

export const about = {
  introduction: `I’m ${personal.name}, a software engineer based in ${personal.location}.`,
  journey: "I studied information technology at the University of Moratuwa. My career background includes an internship at the ICT Agency of Sri Lanka and part-time work at ExDu Consultants.",
  interests: "My interests span software engineering and artificial intelligence. I’m interested in how AI can support the way we build software.",
  beyond: "More about my interests outside software engineering will be added here.",
} as const;
