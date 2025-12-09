import { Facebook, Instagram, Linkedin, UserRound } from "lucide-react";
export const NAVBAR_TITLE = "Lorem";

export interface NavbarLables {
  label: string;
  link: string;
}

export const PROJECT_ID = "project";
export const SERVICE_ID = "service";
export const ABOUT_ME_ID = "about-me";
export const TESTIMONAIALS_ID = "testimonails";
export const CONTACT_ID = "contact";

export const NAVBAR_ROUTES: NavbarLables[] = [
  { label: "About", link: `/#${ABOUT_ME_ID}` },
  { label: "Services", link: `/#${SERVICE_ID}` },
  { label: "Projects", link: `/#${PROJECT_ID}` },
  { label: "Testimonails", link: `/#${TESTIMONAIALS_ID}` },
];

export const HERO_CONTENT = {
  name: "Gabriel Pires",
  title: ["The Simple,", "Clean Design"],
  description:
    "Agency provides a full service range including technical skills, design, business understanding.",
  buttonText: "See My Work",
  imageAlt: "Gabriel Pires",
};

export const ABOUT_ME = {
  name: "GABRIEL PIRES",
  title: "Professional Web Designer",
  subtitle: "Provides a full service range",
  description: `Ability to put themselves in the merchant's shoes. It is meant to
            partner on the long run, and work as an extension of the merchant's
            team.`,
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
export const FEATURES_CONTENT = {
  subtitle: "Our Features",
  title: ["Give Your Project", "A New Life"],
  description:
    "We provide a full service range including technical skills, design, business understanding.",
  mainFeatures: [
    "Responsive Design",
    "Clean Code",
    "Fast Performance",
    "SEO Optimized",
  ],
  illustration: "/assets/features-illustration.svg",
  bottomSection: {
    title: "I Help Companies Move Faster",
    buttonText: "Get Started",
    description:
      "We provide a full service range including technical skills, design, business understanding.",
    images: {
      star: "/assets/star.svg",
      gift: "/assets/gitft-box.svg",
      cloud: "/assets/cloud.svg",
      block: "/assets/get-started-right-block.svg",
    },
  },
};

export const TESTIMONIALS = [
  {
    name: "Name",
    imageAvatar: UserRound,
    description:
      "description description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description descriptiondescription description description description",
    nameSubtitle: "Subtitle",
  },
  {
    name: "Name",
    imageAvatar: UserRound,
    description: "description description description description",
    nameSubtitle: "Subtitle",
  },
  {
    name: "Name",
    imageAvatar: UserRound,
    description: "description description description description",
    nameSubtitle: "Subtitle",
  },
];

export const MAX_CHAR_TESTIMONIAL = 200;
export const CONTACT_INFO = {
    location: "203, Anand Nagar, Ahmedabad, Gujarat, India",
    phone: "+91 63550 21806",
    email: "jatinundhad0712+contact@gmail.com",
}
