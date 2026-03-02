import {
  ProjectOne,
  ProjectTwo,
  ProjectThree,
  ProjectFour,
  ProjectFive,
  ProjectSix,
} from "@/assets";

export const NavMenus = [
  {
    label: "Home",
    url: "/",
    key: "home",
  },
  {
    label: "Works",
    url: "/?section=works",
    key: "works",
  },
  {
    label: "About",
    url: "/?section=about",
    key: "about",
  },
  {
    label: "Services",
    url: "/?section=services",
    key: "services",
  },
  {
    label: "Testimonial",
    url: "/?section=testimonial",
    key: "testimonial",
  },
];

export const ProjectsData = [
  {
    id: 1,
    title: "EasyTravel Booking App",
    description:
      "A modern travel booking application with flight search, ticket selection, and secure payment integration. Designed with a smooth mobile-first UI experience.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    image: ProjectOne,
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce application with product management, cart system, authentication, and order tracking dashboard.",
    techStack: ["Next.js", "Prisma", "PostgreSQL", "Clerk", "Zustand"],
    image: ProjectTwo,
  },
  {
    id: 3,
    title: "Learning Management System",
    description:
      "Complete LMS platform with course creation, video streaming, quiz system, and student progress tracking.",
    techStack: ["Next.js", "Firebase", "ShadCN UI", "Tailwind CSS"],
    image: ProjectThree,
  },
  {
    id: 4,
    title: "AI Personal Tutor App",
    description:
      "AI-powered quiz and study assistant that generates questions dynamically based on difficulty level and topic.",
    techStack: ["Next.js", "Prisma", "Gemini API", "PostgreSQL"],
    image: ProjectFour,
  },
  {
    id: 5,
    title: "Admin Analytics Dashboard",
    description:
      "Professional dashboard with role-based access control, financial reporting, and dynamic statistical summaries.",
    techStack: ["React", "Chart.js", "Node.js", "JWT", "MySQL"],
    image: ProjectFive,
  },
  {
    id: 6,
    title: "RC Toys Online Store",
    description:
      "Online toy store with category filters, wishlist, cart functionality, and secure checkout system.",
    techStack: ["Next.js", "Prisma", "Stripe", "Tailwind CSS"],
    image: ProjectSix,
  },
];
