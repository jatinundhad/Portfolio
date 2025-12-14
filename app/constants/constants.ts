import { Instagram, Linkedin } from "lucide-react";
export const NAVBAR_TITLE = "JU";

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
  { label: "About", link: `#${ABOUT_ME_ID}` },
  { label: "Services", link: `#${SERVICE_ID}` },
  { label: "Projects", link: `#${PROJECT_ID}` },
  { label: "Testimonails", link: `#${TESTIMONAIALS_ID}` },
];

export const HERO_CONTENT = {
  name: "Jatin Undhad",
  title: ["Software Developer &", "Freelancer"],
  description:
    "I provide a full service range including Web development, Database design and Backend APIs.",
  buttonText: "See My Work",
  imageAlt: "Jatin Undhad",
};

export const ABOUT_ME = {
  name: "Jatin Undhad",
  title: "Professional Software Developer",
  subtitle: "Full Stack Developer",
  description: `I am a passionate software developer with a strong background in Web Development, Database Design, and Developing backend APIs.`,
  experience: 5,
  projects: 3,
};

export const TECHNOLOGIES_FILES = [
  "angular.svg",
  "mongodb.svg",
  "nextjs.svg",
  "pytest.svg",
  "python.svg",
  "reactjs.svg",
  "jest.svg",
  "redux.svg",
  "nodejs.svg",
];

export interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  github: string;
  demo?: string;
}

export const ALL_PROJECTS: ProjectCardProps[] = [
  {
    title: "Portfolio",
    description:
      "A comprehensive personal portfolio designed to showcase my professional journey and technical expertise. Built using Next.js and TypeScript, this application features a highly responsive and accessible UI crafted with Tailwind CSS. It includes a dynamic project gallery, a dedicated services section, and a fully functional contact form integrated with EmailJS for real-time communication. The project demonstrates my ability to build performant, scalable, and aesthetically pleasing web applications with a focus on clean code and modern design principles.",
    image: "/assets/projects/portfolio.png",
    github: "https://github.com/jatinundhad/Portfolio",
  },
  {
    title: "Docs Clone",
    description:
      "This Real-Time Collaborative Document Editor is a sophisticated full-stack web application that replicates the core functionality of Google Docs while integrating advanced Generative AI capabilities. Built with React, TypeScript, and Node.js, it features a robust Socket.io architecture that enables multiple users to edit documents simultaneously with live synchronization and real-time cursor tracking. The platform includes a secure authentication system, a feature-rich text editor, and an intelligent writing assistant powered by LangChain that offers smart content suggestions. This project demonstrates expertise in building scalable, interactive web solutions by combining complex real-time data handling with modern AI integration and a responsive, professional user interface.",
    image: "/assets/projects/docs-clone.png",
    github: "https://github.com/jatinundhad/Docs-Clone",
  },
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/assets/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
  {
    title: "title",
    description:
      "description description description description description description description description description description description description description descriptionv description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description description",
    image: "/assets/projects/docs.jpg",
    github: "github",
    demo: "demo",
  },
];

export const SERVICE_CONTENT = {
  subtitle: "Service",
  title: "How Can I Help You With?",
  items: [
    {
      title: "Frontend Development",
      description:
        "Specialized in creating high perfomance and scalable web app in React, Angular and NextJS.",
      icon: "Monitor",
    },
    {
      title: "Backend Development",
      description:
        "Provides services related to developing scalable Backend APIs using various programming languages including Python, Rust and NodeJS.",
      icon: "Server",
    },
    {
      title: "Database Design",
      description:
        "Provides services related to designing and managing databases using various database management systems including MongoDB, MySQL, PostgreSQL and SQLite.",
      icon: "Database",
    },
    {
      title: "Testing",
      description:
        "Provides services related to testing like unit testing, integration testing and end-to-end testing.",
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
      href: "https://www.linkedin.com/in/jatinundhad",
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/jatinundhad_712/?hl=en",
    },
  ],
};
export const FEATURES_CONTENT = {
  subtitle: "My Expertise",
  title: ["I Provide", "Full Service Range"],
  description:
    "I provide a full service range including technical skills, design, business understanding.",
  mainFeatures: [
    "Secured App",
    "Scalable App",
    "Responsive Design",
    "Clean Code",
    "Fast Performance",
    "Testing",
  ],
  illustration: "/assets/features/features-illustration.svg",
  bottomSection: {
    title: "I Help Customers to solve their problems",
    buttonText: "Get Started",
    description:
      "Every customer has a unique problem, and I help them to solve their problems. I try to understand their needs and provide the best possible solution.",
    images: {
      star: "/assets/features/star.svg",
      gift: "/assets/features/gift-box.svg",
      cloud: "/assets/features/cloud.svg",
      block: "/assets/features/get-started-right-block.svg",
    },
  },
};

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    imageAvatar: "/assets/testimonials/sarah-jenkins.png",
    description:
      "Jatin is an exceptional developer who consistently delivers high-quality code. His ability to understand complex requirements and translate them into seamless user experiences is impressive. A true professional!",
    nameSubtitle: "Project Manager at TechFlow",
  },
  {
    name: "Michael Chen",
    imageAvatar: "/assets/testimonials/michael-chen.png",
    description:
      "Working with Jatin was a game-changer for our project. His expertise in both frontend and backend technologies helped us scale our application efficiently. Highly recommended for full-stack needs.",
    nameSubtitle: "CTO at StartUp Inc",
  },
  {
    name: "Emily Rodriguez",
    imageAvatar: "/assets/testimonials/emily-rodriguez.png",
    description:
      "I love working with Jatin! He has a great eye for detail and always ensures the implementation matches the design perfectly. His communication skills make collaboration smooth and effortless.",
    nameSubtitle: "Product Designer",
  },
];

export const MAX_CHAR_TESTIMONIAL = 150;
export const CONTACT_INFO = {
  location: "203, Anand Nagar, Ahmedabad, Gujarat, India",
  phone: "+91 63550 21806",
  email: "jatinundhad0712+contact@gmail.com",
};
