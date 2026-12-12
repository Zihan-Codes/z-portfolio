export type ProfileImage = {
  src: `/images/profile/${string}`;
  alt: string;
};

export const homepage = {
  tagline: "Building reliable systems. Solving real-world problems.",
  introduction: "I'm a full-stack software engineer with a strong focus on backend development, enterprise applications and API integrations. Currently exploring artificial intelligence and its practical applications.",
  portrait: { src: "/images/profile/portrait.jpg", alt: "Mohamed Zihan in a dark suit and purple tie" } satisfies ProfileImage,
} as const;
