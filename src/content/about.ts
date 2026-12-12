import { upcoming, undergraduate } from "./education";
import { currentEmployment, exduEmployment } from "./experience";
import type { ProfileImage } from "./home";
import { personal } from "./personal";

type AboutPhoto = ProfileImage & { width: number; height: number; caption?: string };

export const learningJourneyId = "artificial-intelligence";

type AboutSection = { id?: string; title: string; paragraphs: readonly string[]; photo?: AboutPhoto };

type PersonalInterest = {
  title: string;
  icon: "sprout" | "train";
  image: { src: `/images/interests/${string}`; alt: string; position: string };
  paragraphs: readonly string[];
  tags: readonly string[];
};

type AboutContent = {
  introduction: string;
  sections: readonly AboutSection[];
  graduation: AboutSection & { photo: AboutPhoto };
  beyond: { title: string; subtitle: string; illustrationNote: string; interests: readonly PersonalInterest[] };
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
      paragraphs: [
        "My experience spans web development, mobile applications, software security, blockchain technology and technical education.",
        `During my final year at the ${undergraduate.institution}, I worked part-time as a ${exduEmployment.title} at ${exduEmployment.employer}. I worked on freelance software projects and developed skills in academic literature review and technical writing.`,
      ],
      photo: {
        src: "/images/profile/about.png",
        alt: "Mohamed Zihan standing with his arms crossed",
        width: 4016,
        height: 5020,
      },
    },
    {
      id: learningJourneyId,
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
  graduation: {
    title: "A milestone worth remembering.",
    paragraphs: ["Completing my degree in Information Technology at the University of Moratuwa marked an important milestone in my journey as a software engineer."],
    photo: {
      src: "/images/profile/personal.jpg",
      alt: "Mohamed Zihan wearing graduation robes outdoors",
      width: 1367,
      height: 2048,
    },
  },
  beyond: {
    title: "Beyond the Keyboard",
    subtitle: "A little about my life outside software engineering.",
    illustrationNote: "Images are AI-generated representations of my personal interests.",
    interests: [
      {
        title: "Gardening",
        icon: "sprout",
        image: {
          src: "/images/interests/gardening.png",
          alt: "Potted vegetables and herbs beside a basket of freshly picked tomatoes and chillies",
          position: "center 91%",
        },
        paragraphs: [
          "I enjoy growing vegetables in pots, especially chillies, capsicum, tomatoes, okra, brinjals and mint.",
          "I prefer natural growing methods, using vermicompost, neem oil, fish amino acid and homemade garden preparations. I enjoy experimenting with growing techniques, from seedlings to harvest.",
        ],
        tags: ["Container gardening", "Natural fertilizers", "Homegrown vegetables", "Sustainable gardening"],
      },
      {
        title: "Travelling",
        icon: "train",
        image: {
          src: "/images/interests/travelling.png",
          alt: "A train passenger looks out toward an arched railway bridge in a green hillside landscape",
          position: "44% center",
        },
        paragraphs: [
          "I enjoy exploring new places, especially through train journeys and motorcycle rides.",
          "Travelling allows me to discover scenic routes, enjoy nature and take a break from my everyday routine.",
        ],
        tags: ["Train journeys", "Motorcycle rides", "Exploring nature"],
      },
    ],
  },
};
