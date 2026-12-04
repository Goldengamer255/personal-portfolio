export const filters = [
  {
    "id": "starred",
    "label": "★ Starred"
  },
  {
    "id": "all",
    "label": "All"
  },
  {
    "id": "web",
    "label": "Web"
  },
  {
    "id": "backend",
    "label": "Backend"
  },
  {
    "id": "systems",
    "label": "Systems"
  },
  {
    "id": "ai",
    "label": "AI"
  }
]

export const projects = [
  {
    "title": "BloomGI Analytics Platform",
    "image": "images/projects/bloomgi.jpg",
    "tags": [
      "starred",
      "web",
      "backend"
    ],
    "description": "A full-stack MERN health platform engineered to securely track symptom telemetry and map physiological trigger trends over time.",
    "tech": [
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "link": {
      "href": "https://bloomgi.onrender.com/",
      "label": "View live site"
    },
    "note": "Source code private"
  },
  {
    "title": "Modern Floors website",
    "image": "images/projects/modern-floors.jpg",
    "tags": [
      "starred",
      "web"
    ],
    "description": "The public website for my family's flooring business. It shows customers what the business does and gives them a clear way to get in touch.",
    "tech": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "link": {
      "href": "https://modernfloors.co.nz/",
      "label": "Visit website"
    }
  },
  {
    "title": "Personal portfolio website",
    "image": "images/projects/portfolio.jpg",
    "tags": [
      "starred",
      "web"
    ],
    "description": "The site you're on: a single-page portfolio with a cursor-reactive title, scroll-driven animations and filterable projects, built and deployed automatically with GitHub Actions.",
    "tech": [
      "React",
      "Tailwind CSS",
      "Motion",
      "GSAP"
    ],
    "link": {
      "href": "https://github.com/Goldengamer255/personal-portfolio",
      "label": "View source"
    }
  },
  {
    "title": "NZSL web app",
    "image": "images/projects/nzsl-web-app.svg",
    "tags": [
      "web"
    ],
    "description": "A front end for a New Zealand Sign Language support group. The first version is hand-built HTML, CSS and SVG with no scripting; the second adds client-side behaviour on a fresh codebase.",
    "tech": [
      "HTML",
      "CSS",
      "SVG",
      "JavaScript"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "NZSL web API",
    "image": "images/projects/nzsl-api.svg",
    "tags": [
      "starred",
      "backend",
      "web"
    ],
    "description": "A REST API for the same group: searchable signs, images with a fallback, and comments. Version two adds Basic Authentication, role-based access for users and organizers, and iCalendar (RFC 5545) event output.",
    "tech": [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "SQLite"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "Flight booking service",
    "image": "images/projects/flight-booking.svg",
    "tags": [
      "starred",
      "backend"
    ],
    "description": "A RESTful booking service with registration and login, flight search, and seat booking and cancellation. All 40 integration tests pass.",
    "tech": [
      "Java",
      "Spring Boot",
      "JPA",
      "Hibernate"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "Loan application and verification system",
    "image": "images/projects/lavs.svg",
    "tags": [
      "starred",
      "backend"
    ],
    "description": "A four-person team project. I built the business-rules layer that validates applications and the repayment service, and set up JaCoCo to hold the codebase to 95% test coverage.",
    "tech": [
      "Java",
      "Maven",
      "JaCoCo"
    ],
    "link": {
      "href": "https://www.youtube.com/watch?v=eYy1QFQaWfQ",
      "label": "Watch demo"
    },
    "note": "University coursework, code private"
  },
  {
    "title": "Parallel task scheduler",
    "image": "images/projects/scheduler.svg",
    "tags": [
      "starred",
      "systems"
    ],
    "description": "A team of five built a scheduler that places a graph of dependent tasks onto processors. I wrote the search pruning (critical-path and load-balance bounds, duplicate-state detection) and shipped the runnable jar.",
    "tech": [
      "Java",
      "Maven"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "Sokoban",
    "image": "images/projects/sokoban.svg",
    "tags": [
      "systems"
    ],
    "description": "The box-pushing puzzle game in C, with manual memory management and a stack-based undo so you can walk back any move.",
    "tech": [
      "C"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "Hybrid file system",
    "image": "images/projects/hybrid-filesystem.svg",
    "tags": [
      "systems"
    ],
    "description": "A user-space file system built with FUSE for an operating systems course, tested on Ubuntu.",
    "tech": [
      "Python",
      "FUSE"
    ],
    "note": "University coursework, code private"
  },
  {
    "title": "AI ethics courtroom",
    "image": "images/projects/ai-courtroom.svg",
    "tags": [
      "ai"
    ],
    "description": "A JavaFX simulation that uses GPT-4 to run an AI ethics courtroom scenario, with the trial flow modelled by the State pattern and shared services behind a Singleton.",
    "tech": [
      "Java",
      "JavaFX",
      "GPT-4"
    ]
  },
  {
    "title": "Jetbot traffic-sign recognition",
    "image": "images/projects/jetbot.svg",
    "tags": [
      "ai"
    ],
    "description": "A group project that teaches a Jetbot robot to recognise traffic signs, delivered through weekly milestones.",
    "tech": [
      "Python",
      "Machine learning"
    ],
    "note": "University coursework, code private"
  }
]
