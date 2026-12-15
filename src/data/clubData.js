/* ==========================================================================
   Sample Data for FIXED Society
   Centralized ES module imported by React page components.
   ========================================================================== */

export const CLUB_DATA = {
  events: [
    {
      id: "web-bootcamp",
      title: "Modern Web Development Bootcamp",
      category: "Workshop",
      date: "2026-12-22",
      time: "11:00 AM - 2:00 PM",
      location: "IT Building - Lab 3",
      seats: 40,
      speaker: "Eng. Karim Hassan",
      summary: "Hands-on session covering responsive HTML5, CSS Grid, and interactive JavaScript.",
      description:
        "Learn how to structure semantic web pages, design responsive layouts that look great on both mobile and desktop, and validate forms cleanly using JavaScript and React.",
      agenda: [
        "11:00 AM - Semantic HTML & Accessibility",
        "12:00 PM - Responsive CSS Flexbox & Grid",
        "01:00 PM - React Components & Form Validation",
        "01:45 PM - Mini Project Q&A"
      ]
    },
    {
      id: "firebase-cloud-day",
      title: "Firebase & Cloud Databases Day",
      category: "Workshop",
      date: "2026-12-28",
      time: "12:00 PM - 3:00 PM",
      location: "Main Auditorium",
      seats: 60,
      speaker: "Dr. Ashraf Abdelaziz & Club Mentors",
      summary: "Connect front-end websites to Cloud Firestore and add user login with Firebase Auth.",
      description:
        "A practical introduction to serverless backends using Google Firebase. Students will build a real form connected to Cloud Firestore and implement authentication.",
      agenda: [
        "12:00 PM - Intro to Serverless & Firebase",
        "01:00 PM - Storing Form Submissions in Firestore",
        "02:00 PM - Implementing Login with Firebase Auth"
      ]
    },
    {
      id: "batu-hackathon",
      title: "BATU Winter Innovation Hackathon",
      category: "Hackathon",
      date: "2026-12-10",
      time: "9:00 AM - 6:00 PM",
      location: "Innovation Hall",
      seats: 80,
      speaker: "Faculty Judging Panel",
      summary: "Team up in groups of 3-5 students to build practical campus tech solutions in one day.",
      description:
        "Our flagship annual hackathon! Compete with fellow IT students to design and prototype web applications that solve real challenges at Borg El Arab Technological University.",
      agenda: [
        "09:00 AM - Opening & Team Check-in",
        "10:00 AM - Coding Sprint Begins",
        "03:30 PM - Final Pitch Presentations",
        "05:30 PM - Awards & Certificates"
      ]
    },
    {
      id: "cybersecurity-101",
      title: "Web Security & Safe Coding Seminar",
      category: "Seminar",
      date: "2027-01-18",
      time: "1:00 PM - 3:00 PM",
      location: "Lecture Hall B2",
      seats: 50,
      speaker: "Eng. Salma Nabil",
      summary: "Discover common web vulnerabilities like XSS and learn how to validate user input safely.",
      description:
        "Understand how attackers target web forms and how developers protect applications using input sanitization, validation, and proper authentication rules.",
      agenda: [
        "01:00 PM - Common OWASP Risks",
        "02:00 PM - Secure Validation & Auth Practices",
        "02:40 PM - Live Demo & Q&A"
      ]
    }
  ],

  members: [
    {
      name: "Omar Mahmoud",
      initials: "OM",
      photo: "images/omar-mahmoud.jpeg",
      role: "Club Head",
      track: "Board",
      level: "Second Level - IT",
      bio: "Leads club strategy, coordinates technical workshops, and oversees project teams."
    },
    {
      name: "Hanen Ahmed",
      initials: "HA",
      role: "Member",
      track: "Web",
      level: "Second Level - IT",
      bio: "Contributes to front-end design, HTML/CSS layouts, and responsive user interfaces."
    },
    {
      name: "Farida Essam",
      initials: "FE",
      role: "Member",
      track: "Web",
      level: "Second Level - IT",
      bio: "Works on React interactivity, form validation, and Firebase data integration."
    },
    {
      name: "Habiba Goda",
      initials: "HG",
      role: "Member",
      track: "AI",
      level: "Second Level - IT",
      bio: "Participates in Python study jams, data workshops, and technical content prep."
    },
    {
      name: "Kermena Hany",
      initials: "KH",
      role: "Member",
      track: "Security",
      level: "Second Level - IT",
      bio: "Focuses on safe coding practices, input validation checks, and campus CTF events."
    },
    {
      name: "Aya Roshdy",
      initials: "AR",
      role: "Member",
      track: "Board",
      level: "Second Level - IT",
      bio: "Coordinates event registrations, student outreach, and club activity documentation."
    }
  ],

  news: [
    {
      id: "news-1",
      title: "Registration Open for Winter Web Bootcamp",
      category: "Announcement",
      date: "2026-12-12",
      summary: "Seats are now open for Second Level IT students to join our hands-on Web Development I prep bootcamp.",
      content:
        "We are excited to announce our upcoming Modern Web Development Bootcamp in Lab 3. Participants will build a multi-page responsive React app and connect forms to Firebase."
    },
    {
      id: "news-2",
      title: "FIXED Society Wins 1st Place at Regional Tech Fair",
      category: "Achievement",
      date: "2026-12-05",
      summary: "Our student web team presented a smart campus attendance portal and earned top honors.",
      content:
        "Members of FIXED Society represented the Faculty of Industrial Technology and Energy and won 1st place for clean UI design and real-time cloud synchronization."
    },
    {
      id: "news-3",
      title: "Recap: Git & GitHub Collaboration Workshop",
      category: "Recap",
      date: "2026-11-26",
      summary: "Over 55 students learned branching, pull requests, and team workflows for university projects.",
      content:
        "Thank you to everyone who attended our Git & GitHub session! Slides and cheat sheets have been shared with all registered club members."
    },
    {
      id: "news-4",
      title: "Call for Volunteer Mentors for Spring Semester",
      category: "Announcement",
      date: "2026-11-18",
      summary: "Passionate about web design, UI/UX, or React? Apply to mentor incoming first-year students.",
      content:
        "Mentors help run weekly office hours and review student code. Reach out through our Contact page to volunteer."
    }
  ],

  gallery: [
    {
      title: "Web Bootcamp Lab Session",
      category: "Workshops",
      date: "November 2026",
      image: "images/gallery-bootcamp.svg",
      caption: "Students building responsive grid layouts during our Saturday lab workshop."
    },
    {
      title: "Hackathon Pitch Night",
      category: "Competitions",
      date: "October 2026",
      image: "images/gallery-hackathon.svg",
      caption: "Teams presenting live prototypes to faculty judges in Innovation Hall."
    },
    {
      title: "Club Orientation Day",
      category: "Community",
      date: "September 2026",
      image: "images/gallery-orientation.svg",
      caption: "Welcoming new IT students at the Faculty of Industrial Technology and Energy."
    },
    {
      title: "Firebase Study Jam",
      category: "Workshops",
      date: "November 2026",
      image: "images/gallery-firebase.svg",
      caption: "Connecting web projects to Firestore and Firebase Authentication."
    },
    {
      title: "Regional Tech Fair Award",
      category: "Competitions",
      date: "December 2026",
      image: "images/gallery-award.svg",
      caption: "Celebrating our club team winning first place in the student web showcase."
    },
    {
      title: "Weekly Code Review Circle",
      category: "Community",
      date: "December 2026",
      image: "images/gallery-codereview.svg",
      caption: "Peer-to-peer HTML, CSS, JavaScript, and React code reviews before final exams."
    }
  ],

  faqs: [
    {
      q: "Who can join FIXED Society?",
      a: "All students at Borg El Arab Technological University, especially in the Information Technology Department, are welcome to join our events and tracks."
    },
    {
      q: "Is there any fee to attend workshops or hackathons?",
      a: "No! All club workshops, seminars, and campus hackathons are 100% free for university students."
    },
    {
      q: "How do I register for an upcoming event?",
      a: "Go to the Events page, choose the event you want, and click 'Register' — or go directly to the Registration page and submit your details."
    },
    {
      q: "Do I need prior coding experience?",
      a: "Not at all. We offer beginner-friendly tracks starting from basic HTML & CSS up to JavaScript, React, and Firebase cloud apps."
    },
    {
      q: "How is my form data stored?",
      a: "Registrations and contact messages are saved in Google Cloud Firestore, and members sign in using their registered email and Student ID."
    }
  ]
};
