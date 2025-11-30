export const NAVBAR_TITLE = "Lorem";
export const NAVBAR_ROUTES = ["About", "Services", "Projects", "FAQ"];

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
