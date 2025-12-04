import { Facebook, Instagram, Linkedin } from "lucide-react";
export const NAVBAR_TITLE = "Lorem";

export interface NavbarLables {
  label: string;
  link: string;
}

export const PROJECT_ID = "project";
export const SERVICE_ID = "service";

export const NAVBAR_ROUTES: NavbarLables[] = [
  { label: "About", link: "" },
  { label: "Services", link: `/#${SERVICE_ID}` },
  { label: "Projects", link: `/#${PROJECT_ID}` },
  { label: "FAQ", link: "" },
];

export const HERO_CONTENT = {
  name: "Gabriel Pires",
  title: ["The Simple,", "Clean Design"],
  description:
    "Agency provides a full service range including technical skills, design, business understanding.",
  buttonText: "See My Work",
  imageAlt: "Gabriel Pires",
};

export const TECHNOLOGIES_FILES = [
  "angular.png",
  "mongo-db.png",
  "next-js.png",
  "pytest.png",
  "python.png",
  "react-js.png",
  "jest.png",
  "redux.png",
];

export interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  github: string;
  demo: string;
}

export const ALL_PROJECTS: ProjectCardProps[] = [
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
];

export const SERVICE_CONTENT = {
  subtitle: "Service",
  title: "How I Can Help You With",
  items: [
    {
      title: "Frontend Development",
      description:
        "Full service range including technical skills, design, business understanding.",
      icon: "Monitor",
    },
    {
      title: "Backend Development",
      description:
        "Full service range including technical skills, design, business understanding.",
      icon: "Server",
    },
    {
      title: "Database Design",
      description:
        "Agency provides a full service range including technical skills, design, business understanding.",
      icon: "Database",
    },
    {
      title: "Testing",
      description:
        "Full service range including technical skills, design, business understanding.",
      icon: "CheckSquare",
    },
  ],
};

export const FOOTER = {
  title: "Personal",
  services: ["Design", "Development", "DB Design", "API"],
  socialMedia: [
    {
      icon: Linkedin,
      href: "",
    },
    {
      icon: Facebook,
      href: "",
    },
    {
      icon: Instagram,
      href: "",
    },
  ],
};
