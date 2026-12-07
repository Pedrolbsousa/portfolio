export type Project = {
  slug: "k2p" | "kenzie-hub" | "gdash";
  title: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  details?: { title: string; text: string }[];
};
