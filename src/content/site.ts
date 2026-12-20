const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(
  /\/+$/,
  "",
);

export const site = {
  url: configuredUrl || "http://localhost:3000",
  name: "Irshad Ullah",
  title: "Full-Stack Mobile & Web Developer",
  intro:
    "I build mobile apps with Flutter and React Native, web apps with React, and the APIs and databases behind them.",
  description:
    "Irshad Ullah is a full-stack mobile and web developer in Islamabad. See projects built with Flutter, React Native, React, Node.js and FastAPI.",
  email: "irshadullah062021@gmail.com",
  github: "https://github.com/Irshad-ullah",
  linkedin: "https://www.linkedin.com/in/irshad-ullah-a405452a1/",
  location: "Islamabad, Pakistan",
  cv: {
    /** Set to false to hide every CV button on the site. */
    enabled: true,
    href: "/Irshad-Ullah-CV.pdf",
    fileName: "Irshad-Ullah-CV.pdf",
  },
  nav: [
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export const about = {
  paragraphs: [
    "I'm a Software Engineer and ML enthusiast graduating from COMSATS University Islamabad in Spring 2027. I like working across a whole product: the screens people use, the APIs behind them, the database, and the tests that keep it working.",
    "My projects include a Flutter movie app with its own recommendation service, a real-time chat system tested through a Jenkins pipeline, and an AI career guidance platform built with two teammates. I'm most interested in mobile and full-stack development, and in using AI where it solves a real problem.",
  ],
  education: {
    degree: "BS Computer Science",
    school: "COMSATS University Islamabad",
    note: "Expected graduation: Spring 2027",
  },
  certification: {
    name: "React Native: The Practical Guide",
    issuer: "Udemy, Academind by Maximilian Schwarzmüller",
    note: "December 2026, 28.5 hours",
    verifyUrl: "https://ude.my/UC-76c4d5eb-41c1-4867-b6c3-33fbbde8f56d",
    pdf: "/react-native-certificate.pdf",
  },
  problemSolving: {
    name: "100+ LeetCode problems solved in Java",
    note: "Arrays, linked lists, stacks, heaps and tries",
    url: "https://github.com/Irshad-ullah/LeetCodeChallenge",
  },
} as const;

export const contact = {
  heading: "Let's talk",
  text: "I'm open to mobile and full-stack opportunities. Email is the quickest way to reach me.",
} as const;
