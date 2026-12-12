import { upcoming, undergraduate } from "./education";
import { currentEmployment } from "./experience";
import type { ProfileImage } from "./home";
import { personal } from "./personal";

type AboutPhoto = ProfileImage & { width: number; height: number; caption?: string };

type AboutSection = { title: string; paragraphs: readonly string[]; photo?: AboutPhoto };

type AboutContent = {
  introduction: string;
  sections: readonly AboutSection[];
  beyond?: { paragraphs?: readonly string[]; photos?: readonly AboutPhoto[] };
};

export const about: AboutContent = {
  introduction: `I'm ${personal.name}, a software engineer from ${personal.location} with a background in Information Technology from the ${undergraduate.institution}.`,
  sections: [
    {
      title: "My work",
      paragraphs: [
        `I currently work as a Software Engineer at ${currentEmployment.employer}, a US-based company, where I contribute to enterprise software development with a focus on backend systems, REST APIs, third-party integrations and database optimization.`,
        "I solve business problems, develop full-stack features, maintain production systems and collaborate with other engineers to deliver reliable software.",
      ],
    },
    {
      title: "My journey",
      paragraphs: ["My experience spans web development, mobile applications, software security, blockchain technology and technical education."],
      photo: {
        src: "/images/profile/about.png",
        alt: "Mohamed Zihan standing with his arms crossed",
        width: 4016,
        height: 5020,
      },
    },
    {
      title: "Artificial intelligence",
      paragraphs: [
        "I'm interested in practical applications of AI that solve real-world problems.",
        `I've been selected for admission to the ${upcoming.name} programme at the ${upcoming.institution} for the ${upcoming.period}.`,
      ],
    },
    {
      title: "How I approach software",
      paragraphs: ["I start by understanding the problem, then make engineering decisions that serve the people who will use the software."],
    },
  ],
  beyond: {
    photos: [{
      src: "/images/profile/personal.jpg",
      alt: "Mohamed Zihan wearing graduation robes outdoors",
      width: 1367,
      height: 2048,
    }],
  },
};
