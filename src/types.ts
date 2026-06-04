export interface Project {
  id: string;
  title: string;
  category: "films" | "design" | "audio" | "brands";
  image: string;
  client: string;
  platforms: string[];
  metrics: string;
  description: string;
  fullStory: string;
  roles: string[];
  date: string;
}

export interface ServicePackage {
  id: string;
  title: string;
  price: number;
  description: string;
  deliverables: string[];
  turnaround: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string; // lucide icon name
  handle: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}
