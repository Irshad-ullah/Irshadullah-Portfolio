import type { StaticImageData } from "next/image";
import type { IconName } from "@/components/icon";

import muqayyimDashboard from "../../public/images/muqayyim-dashboard.webp";
import muqayyimMatches from "../../public/images/muqayyim-career-matches.webp";
import muqayyimReadiness from "../../public/images/muqayyim-readiness.webp";
import muqayyimCvBuilder from "../../public/images/muqayyim-cv-builder.webp";
import muqayyimQuiz from "../../public/images/muqayyim-quiz.webp";
import muqayyimInterview from "../../public/images/muqayyim-interview.webp";
import muqayyimLearningPath from "../../public/images/muqayyim-learning-path.webp";
import muqayyimLogin from "../../public/images/muqayyim-login.webp";
import movieappHome from "../../public/images/movieapp-home.webp";
import movieappBrowse from "../../public/images/movieapp-browse.webp";
import movieappDetails from "../../public/images/movieapp-details.webp";
import movieappTrailer from "../../public/images/movieapp-trailer.webp";
import mealCategories from "../../public/images/mealcatalogue-categories.webp";
import mealList from "../../public/images/mealcatalogue-list.webp";
import mealDetails from "../../public/images/mealcatalogue-details.webp";
import mealDrawer from "../../public/images/mealcatalogue-drawer.webp";

export type Layer = { label: string; icon: IconName; tech: string[] };

export type Screenshot = {
  image: StaticImageData;
  caption: string;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  /** Short line under the project name. */
  type: string;
  platform: string;
  dates: string;
  github: string;
  summary: string;
  problem: string;
  /** The real layers of the project, from the screen inwards. */
  layers: Layer[];
  /** Full stack shown in the key facts of the case study. */
  stack: { label: string; items: string[] }[];
  howItWorks: { title: string; text: string }[];
  highlights: string[];
  /** Decides which frame the screenshots are shown in. */
  frame: "browser" | "phone";
  screenshots: Screenshot[];
  /** Diagrams used in place of screenshots. */
  diagrams?: boolean;
};

export const projects: Project[] = [
  {
    slug: "muqayyim",
    name: "Muqayyim",
    type: "Final year project, team of three",
    platform: "Web application",
    dates: "March 2026 – December 2026",
    github: "https://github.com/Irshad-ullah/Muqayyim",
    summary:
      "An AI career platform that turns a CV into a skills profile, matches it to IT roles, verifies skills with quizzes, and runs adaptive mock interviews.",
    problem:
      "Job seekers often can't tell which IT roles fit the skills they already have, or what to learn next.",
    layers: [
      { label: "Screen", icon: "monitor", tech: ["React", "Vite", "Tailwind CSS"] },
      { label: "Gateway", icon: "gateway", tech: ["Express API gateway", "Rate limits, routing"] },
      // Services and data are listed in the same order, so each service lines up with its database.
      {
        label: "Services",
        icon: "api",
        tech: ["Core: Node.js", "AI: FastAPI", "Interview: FastAPI"],
      },
      { label: "Data per service", icon: "data", tech: ["core_db", "ai_db + FAISS", "interview_db"] },
    ],
    stack: [
      { label: "Frontend", items: ["React", "Vite", "Tailwind CSS"] },
      { label: "Backend", items: ["Express gateway", "Node.js", "FastAPI"] },
      { label: "Data", items: ["MongoDB (one database per service)", "FAISS"] },
      { label: "AI", items: ["Gemini", "bge-small embeddings", "spaCy", "MediaPipe"] },
    ],
    howItWorks: [
      {
        title: "One gateway, three services",
        text: "The React app talks only to an Express API gateway, which applies rate limits and routes requests to a Node.js core service, a FastAPI AI service and a FastAPI interview service. Each service has its own MongoDB database.",
      },
      {
        title: "CV parsing",
        text: "Uploaded CVs (PDF, DOC or DOCX) are parsed into skills, education, experience and certifications, which the user reviews.",
      },
      {
        title: "Career matching",
        text: "The user's skills are compared with what each of 49 IT roles needs. The match percentage counts exact matches, aliases and accepted alternatives, and shows which skills are held or missing. Embeddings and a FAISS index add hints when a missing skill is related to one the user has.",
      },
      {
        title: "Learning path",
        text: "Missing skills become an ordered learning path. The structure is built by code, and Gemini only adds explanations and suggested resources.",
      },
      {
        title: "Skill quizzes",
        text: "Users verify their skills with AI-generated quizzes.",
      },
      {
        title: "Adaptive mock interviews",
        text: "Users practise by text or voice. Gemini writes follow-ups and later questions based on the answers. If the camera is on, MediaPipe analyses presence in the browser.",
      },
      {
        title: "Readiness score",
        text: "A score for each career combines skill proof, skill match, interviews and learning.",
      },
      {
        title: "Admin panel",
        text: "Admins can preview profession data before publishing it, and restore earlier versions.",
      },
    ],
    highlights: [
      "Microservices: API gateway, 3 services, a database each",
      "Adaptive AI mock interviews with voice mode",
      "1,900+ automated tests across the services and frontend",
    ],
    frame: "browser",
    screenshots: [
      {
        image: muqayyimDashboard,
        caption: "Dashboard",
        alt: "Muqayyim dashboard showing a confirmed CV and a 90% career readiness score for Frontend Developer",
      },
      {
        image: muqayyimMatches,
        caption: "Career matches with skill gaps",
        alt: "List of IT careers ranked by match percentage, with held and missing skill counts for each",
      },
      {
        image: muqayyimReadiness,
        caption: "Career readiness score",
        alt: "Readiness score of 90% for Frontend Developer, broken down into skill proof, skill match, interview and learning",
      },
      {
        image: muqayyimCvBuilder,
        caption: "CV builder with live preview",
        alt: "CV builder form for personal information beside a live preview of the finished CV",
      },
      {
        image: muqayyimQuiz,
        caption: "Skill verification quiz",
        alt: "Timed AWS quiz on question 3 of 20, with four answer options",
      },
      {
        image: muqayyimInterview,
        caption: "AI mock interview",
        alt: "Frontend Developer mock interview chat with a follow-up question, the user's answers and a small camera view",
      },
      {
        image: muqayyimLearningPath,
        caption: "Learning path",
        alt: "Learning path for Full-Stack Developer with four ordered modules, a weekly plan and suggested resources",
      },
      {
        image: muqayyimLogin,
        caption: "Sign-in page",
        alt: "Muqayyim sign-in page with a list of the platform's features beside the form",
      },
    ],
  },
  {
    slug: "movieapp",
    name: "MovieApp",
    type: "Mobile app, Flutter",
    platform: "Mobile",
    dates: "December 2025",
    github: "https://github.com/Irshad-ullah/MovieApp",
    summary: "A Flutter movie app that recommends what to watch from the ratings you give.",
    problem:
      "Popular lists are the same for everyone. This app learns from each user's own ratings.",
    layers: [
      { label: "Screen", icon: "phone", tech: ["Flutter", "Dart"] },
      { label: "API", icon: "api", tech: ["FastAPI", "TMDB API"] },
      { label: "Data", icon: "data", tech: ["Firebase Realtime Database"] },
    ],
    stack: [
      { label: "App", items: ["Flutter", "Dart"] },
      { label: "Backend", items: ["FastAPI", "Python", "TMDB API"] },
      { label: "Data", items: ["Firebase Realtime Database"] },
    ],
    howItWorks: [
      {
        title: "Accounts and ratings",
        text: "Firebase handles sign-up and login, and stores each user's ratings.",
      },
      {
        title: "Live movie data",
        text: "Movies come live from TMDB, loading more as the user scrolls, with search and a genre filter.",
      },
      {
        title: "Trailers",
        text: "Trailers play inside the app, with a link to open them in YouTube.",
      },
      {
        title: "Recommendations",
        text: "A Python FastAPI service turns ratings into a taste profile by genre. Low ratings count against a genre and high ratings count for it. It then ranks movies by cosine similarity.",
      },
    ],
    highlights: [
      "Own recommendation service",
      "Live TMDB data with infinite scroll",
      "In-app trailers",
    ],
    frame: "phone",
    screenshots: [
      {
        image: movieappHome,
        caption: "Home",
        alt: "MovieApp home screen with a featured film and a row of recommended movies",
      },
      {
        image: movieappBrowse,
        caption: "Recommendations and genre filter",
        alt: "Recommended movies above a genre filter set to Action and a list of rated films",
      },
      {
        image: movieappDetails,
        caption: "Details and rating",
        alt: "Movie details screen with a poster, description, five-star rating and a Play Trailer button",
      },
      {
        image: movieappTrailer,
        caption: "In-app trailer",
        alt: "Trailer playing inside the app, with an Open in YouTube link below it",
      },
    ],
  },
  {
    slug: "realchat",
    name: "RealChat",
    type: "Full-stack web application",
    platform: "Web application",
    dates: "2026",
    github: "https://github.com/Irshad-ullah/Realtime-chat",
    summary:
      "A real-time chat system where people in the same business can message each other instantly.",
    problem:
      "Team members need to see who is online and get messages without refreshing the page.",
    layers: [
      { label: "Screen", icon: "monitor", tech: ["HTML", "CSS", "JavaScript"] },
      { label: "API", icon: "api", tech: ["Node.js", "Express", "Socket.IO"] },
      { label: "Data", icon: "data", tech: ["MongoDB"] },
    ],
    stack: [
      { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { label: "Backend", items: ["Node.js", "Express", "Socket.IO", "Passport.js"] },
      { label: "Data", items: ["MongoDB"] },
      { label: "DevOps and testing", items: ["Docker Compose", "Jenkins", "Selenium"] },
    ],
    howItWorks: [
      {
        title: "Login",
        text: "Users belong to a business and log in with Passport.js. Sessions are stored in MongoDB.",
      },
      {
        title: "Protected sockets",
        text: "Socket connections use the same login session, so signed-out users can't connect.",
      },
      {
        title: "Messages",
        text: "Messages are saved to MongoDB, then delivered instantly to the other user.",
      },
      {
        title: "Presence",
        text: "The app shows who is online and when someone is typing.",
      },
      {
        title: "Pipeline",
        text: "Docker Compose runs the app and database. A Jenkins pipeline starts them, checks the app responds and runs the browser tests.",
      },
    ],
    highlights: [
      "Live messaging, typing and online status",
      "Docker and Jenkins pipeline",
      "15 Selenium browser tests",
    ],
    frame: "browser",
    screenshots: [],
    diagrams: true,
  },
  {
    slug: "mealcatalogue",
    name: "MealCatalogue",
    type: "Mobile app, React Native",
    platform: "Mobile",
    dates: "July 2025 – August 2025",
    github: "https://github.com/Irshad-ullah/MealCatalogue",
    summary:
      "A React Native app for browsing meals by category, with ingredients, steps and favourites.",
    problem: "A focused project for learning React Native navigation and shared state.",
    layers: [
      { label: "Screen", icon: "phone", tech: ["React Native", "Expo"] },
      { label: "State", icon: "state", tech: ["Redux Toolkit"] },
      { label: "Data", icon: "file", tech: ["Local data file"] },
    ],
    stack: [
      { label: "App", items: ["React Native", "Expo"] },
      { label: "State", items: ["Redux Toolkit"] },
      { label: "Data", items: ["Local data file"] },
    ],
    howItWorks: [
      {
        title: "Browsing",
        text: "Ten categories open into meal lists, then into a detail screen with duration, difficulty, cost, ingredients and steps.",
      },
      {
        title: "Navigation",
        text: "A drawer switches between categories and favourites, with stack navigation for the detail screens.",
      },
      {
        title: "Shared state",
        text: "Redux Toolkit keeps favourites in sync across screens.",
      },
    ],
    highlights: [
      "Drawer and stack navigation",
      "Shared state with Redux Toolkit",
      "Reusable components",
    ],
    frame: "phone",
    screenshots: [
      {
        image: mealCategories,
        caption: "Categories",
        alt: "Grid of coloured meal categories including Italian, Quick & Easy and Hamburgers",
      },
      {
        image: mealList,
        caption: "Meals in a category",
        alt: "Italian category listing Spaghetti with Tomato Sauce with its duration, difficulty and cost",
      },
      {
        image: mealDetails,
        caption: "Ingredients and steps",
        alt: "Meal detail screen with a photo, ingredients, steps and a favourite button",
      },
      {
        image: mealDrawer,
        caption: "Navigation drawer",
        alt: "Navigation drawer open with links to Meal Categories and Favorite",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}
