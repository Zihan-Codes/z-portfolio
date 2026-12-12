type HomepageImage = {
  src: `/images/${string}`;
  alt: string;
};

type HomepageContent = {
  introduction: string;
  portrait?: HomepageImage;
};

export const homepage: HomepageContent = {
  introduction: "I’m interested in building software and exploring how artificial intelligence can support the way we engineer it.",
};
