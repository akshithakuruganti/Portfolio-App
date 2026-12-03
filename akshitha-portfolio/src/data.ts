export const LINKS = {
  email: "mailto:akshitha.kuruganti@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshitha-kuruganti",
  github: "https://github.com/akshithakuruganti",
};

export const CHECKS = [
  { c: "var(--violet)", t: "New features in ReactJS and Redux look the same in every browser" },
  { c: "var(--coral)", t: "Core interfaces run on REST integrations, with API response time improved by 25%" },
  { c: "var(--teal)", t: "Front-end test coverage reaches 90% with Vitest and React Testing Library" },
  { c: "var(--amber)", t: "User engagement rose 20% in the first month after new features shipped" },
];

export const JOBS = [
  {
    c: "var(--violet)",
    when: "Sep 2025 – present",
    title: "Associate AI Engineer, Techsophy",
    place: "Hyderabad, Telangana",
    points: [
      "Built and shipped multiple front-end features with ReactJS and Redux, focused on pixel-perfect, cross-browser consistency. User engagement grew 20% within the first month.",
      "Implemented REST API integrations behind core interfaces, improving API response time by 25%.",
      "Strengthened the automated testing setup with Vitest and React Testing Library, reaching 90% test coverage.",
    ],
  },
  {
    c: "var(--pink)",
    when: "Mar 2025 – Aug 2025",
    title: "Software Engineer Intern, Techsophy",
    place: "Hyderabad, Telangana",
    points: [
      "Introduced automated testing with Jest and React Testing Library, raising coverage by 75% across unit, functional and regression tests.",
      "Helped the team adopt Agile practices and Git-based source control using OpenProject, improving productivity by 15%.",
      "Worked with the team to troubleshoot and resolve software bugs, improving the user experience on the RackIQ project.",
    ],
  },
];

export const PROJECTS = [
  {
    c: "var(--coral)",
    title: "OpenAI chat interface",
    tags: ["ReactJS", "TypeScript", "Vite", "Material UI"],
    intro: "A full-featured AI chat web app with hand-coded, cross-browser layouts. It includes:",
    points: [
      "Switching between models (GPT-4o, o1, o3, GPT-5 and more)",
      "Voice input and a typewriter-style response animation",
      "Natural-language browser tab management",
      "A client-side reminder system with push notifications",
      "A dark and light theme toggle",
    ],
  },
  {
    c: "var(--sky)",
    title: "Sleep apnea detection from photoplethysmography",
    tags: ["TensorFlow", "Python", "ESP-8266"],
    intro: "",
    points: [
      "Built a Temporal Convolutional Network (TCN) to detect whether a person has obstructive sleep apnea.",
      "Reached 81% accuracy on the SpO2 dataset and 91% on SpO2 plus photoplethysmography, using TCN-LSTM and a baseline classifier.",
      "Built a real-time prototype on an ESP-8266 module that correctly detected 50% of patients with sleep apnea.",
    ],
  },
  {
    c: "var(--pink)",
    title: "Reminder application",
    tags: ["ReactJS", "Spring Boot", "MySQL"],
    intro: "A full-stack reminder manager. ReactJS powers the interface, Spring Boot provides the backend APIs, and MySQL stores the reminders. Users can:",
    points: [
      "Create, update and delete reminders",
      "Schedule reminders",
      "View their upcoming tasks",
    ],
  },
  {
    c: "var(--amber)",
    title: "Automatic street light system",
    tags: ["IoT", "ESP8266", "LDR sensor"],
    intro: "",
    points: [
      "Built an IoT system that switches street lights on and off automatically based on ambient light levels.",
      "Used the ESP8266 as the control unit, processing readings from an LDR sensor to drive the lights.",
    ],
  },
];

export const SKILLS = [
  { c: "var(--violet)", name: "Languages", items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "Python", "Dart", "C", "C++ (OOP)", "Java (basic)"] },
  { c: "var(--coral)", name: "Front end", items: ["ReactJS", "Redux", "Material UI", "Bootstrap"] },
  { c: "var(--teal)", name: "Back end", items: ["Node.js", "Spring Boot", "RabbitMQ", "Keycloak"] },
  { c: "var(--violet)", name: "Databases", items: ["MySQL", "PostgreSQL"] },
  { c: "var(--amber)", name: "Testing", items: ["Vitest", "Jest", "React Testing Library"] },
  { c: "var(--sky)", name: "Process", items: ["Git", "Agile", "SDLC", "CI"] },
  { c: "var(--pink)", name: "Concepts", items: ["AI and machine learning", "Neural networks", "APIs", "Database normalization", "Cloud computing"] },
];

export const EDU = [
  {
    c: "var(--amber)",
    title: "B.Tech, Electronics and Communication Engineering",
    sub: "VNR Vignana Jyothi Institute of Engineering and Technology, Hyderabad",
    when: "Dec 2021 – May 2025",
    extra: "CGPA 8.51 / 10.",
    coursework: "Data Structures and Algorithms, Python programming, Computer Networks.",
  },
  {
    c: "var(--teal)",
    title: "Intermediate",
    sub: "Sri Chaitanya Junior Kalasala, Hyderabad",
    when: "April 2019 – May 2021",
    extra: "CGPA 9.44 / 10.",
    coursework: "Mathematics, Physics, Chemistry.",
  },
  {
    c: "var(--coral)",
    title: "Class X (10th grade)",
    sub: "D.D.M.S.P. Obul Reddy Public School, Hyderabad",
    when: "June 2008 – May 2019",
    extra: "CGPA 9.2 / 10.",
    coursework: "",
  },
];

export const NAV: [string, string, string][] = [
  ["experience", "Experience", "var(--violet)"],
  ["projects", "Projects", "var(--coral)"],
  ["skills", "Skills", "var(--teal)"],
  ["education", "Education", "var(--amber)"],
  ["more", "More", "var(--pink)"],
  ["contact", "Contact", "var(--sky)"],
];

export const MORE = {
  certifications: [
    "Certificate of Accomplishment: Introduction to Programming using Python",
    "Certificate of Completion: Kaggle’s Intro to Machine Learning",
  ],
  achievements: [
    "Six-star rating in the problem solving domain on HackerRank",
    "Took part in the International Mathematics Olympiad (IMO) and National Science Olympiad (NSO) at school level",
    "Reached the pre-quarter level in the Times of India spell-bee competitions at school",
  ],
  activities: [
    "Two-day PCB design workshop, VNRVJIET (Department of Electronics and Communication Engineering)",
    "IOT Sprint 2k22 hackathon",
    "Drone workshop at VNRVJIET, including flying a mini-drone",
  ],
  strengths: ["Communication", "Time management", "Adaptability and flexibility", "Leadership"],
  spoken: ["English", "Telugu", "Hindi"],
};