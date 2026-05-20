import { Program, Notice, GalleryItem, StatCounter, Testimonial } from "./types";

export const PROGRAMS: Program[] = [
  {
    id: "science",
    title: "+2 Science",
    type: "Higher Secondary Board",
    description: "A premier academic track designed for future medical, engineering, and pure science professionals. Combines rigorous theoretical training with advanced experimental labs.",
    duration: "2 Years",
    eligibility: "GPA 2.8+ with B+ in Science & Mathematics",
    icon: "Beaker",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
    features: [
      "Advanced Physics, Chemistry & Biology Labs",
      "Dedicated Medical & Engineering Entrance Coaching",
      "Scientific Research Seminars",
      "Aviation & Robotics Club Partnerships"
    ]
  },
  {
    id: "computer-science",
    title: "Computer Science",
    type: "Specialize Tech Track",
    description: "Prepare for the digital frontier. Dive deep into algorithms, modern programming paradigms, web systems, and creative technology designed to mold next-generation software engineers.",
    duration: "2 Years",
    eligibility: "GPA 2.6+ with B in Mathematics",
    icon: "Cpu",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
    features: [
      "Modern Web Tech, Python & JS Bootcamps",
      "AI & Machine Learning Student Workshops",
      "Hackathons & Creative Game Jams",
      "Direct Internships at Tech Partners"
    ]
  },
  {
    id: "management",
    title: "+2 Management",
    type: "Higher Secondary Board",
    description: "Empowering next-generation entrepreneurs, corporate executives, and financial planners with real-world case studies, leadership training, and foundational business acumen.",
    duration: "2 Years",
    eligibility: "GPA 2.4+ in SEE",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    features: [
      "In-house Incubation Centered on Entrepreneurship",
      "Fintech and Investment Portfolio Simulations",
      "Corporate Leadership & Speaking Bootcamps",
      "National Business Case Competitions"
    ]
  },
  {
    id: "entrance-prep",
    title: "Entrance Preparation",
    type: "Accelerated Excellence",
    description: "Our signature intensive booster programs to guarantee placement in highly competitive medical, dental, and engineering universities globally.",
    duration: "6 Months Intensive",
    eligibility: "Science / CS Student background",
    icon: "GraduationCap",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    features: [
      "IOE, IOM, and International Sat / Scholarship Focus",
      "Weekly Mock Tests with Nationwide Ranking",
      "Doubt Solvers & 1-on-1 Mentor Support",
      "Unparalleled Success Record"
    ]
  }
];

export const NOTICES: Notice[] = [
  {
    id: "n1",
    title: "Arniko Foundation Scholarship Allocation Test 2026",
    date: "May 25, 2026",
    category: "admission",
    content: "Registration for the annual Arniko Foundation Scholarship is now open. Exceptional achievers can secure up to 100% tuition coverage. The examination is scheduled for June 5, 2026.",
    isImportant: true
  },
  {
    id: "n2",
    title: "Admissions Portal Live: Academic Year 2026/27",
    date: "May 18, 2026",
    category: "admission",
    content: "We are officially accepting online applications for +2 Science, Computer Science, and Management. Prospective students can submit their online portal application below. Selected students will be called for interview.",
    isImportant: true
  },
  {
    id: "n3",
    title: "Term-1 Examinations Schedule - Grade XI and XII",
    date: "May 14, 2026",
    category: "routine",
    content: "The Terminal-1 examination schedule has been officially published. Examinations begin on June 12, 2026. Hall tickets will be distributed from the administrative desk from June 8 onwards."
  },
  {
    id: "n4",
    title: "National Tech Hackathon & Robotics Championship Host",
    date: "May 10, 2026",
    category: "event",
    content: "Arniko Academy isproud to host this year's National Tech Hackathon. Join us for 48 hours of intense coding, visual creation, and robotics display on June 15-17. Registered student teams receive dedicated lab access."
  },
  {
    id: "n5",
    title: "Updated Practical Lab Routine (Summer Semester)",
    date: "May 08, 2026",
    category: "routine",
    content: "Due to summer hours, lab assignments for Chemistry and Computations have been rescheduled. Active students should review their updated portal boards or approach library registers for printed timings."
  },
  {
    id: "n6",
    title: "International Guest Lecture: Future of Artificial Intelligence",
    date: "May 05, 2026",
    category: "general",
    content: "Dr. Alok Dev from Cambridge University will give an insightful speech on 'Cognitive Models & Ethics in AI.' Attendance is highly encouraged for students across all computer science divisions."
  }
];

export const STATS: StatCounter[] = [
  { id: "s1", label: "Scholarship Holders", value: 120, suffix: "+", icon: "Award" },
  { id: "s2", label: "Successful Graduates", value: 4800, suffix: "+", icon: "GraduationCap" },
  { id: "s3", label: "World-Class Faculty", value: 85, suffix: "+", icon: "Users" },
  { id: "s4", label: "University Placements", value: 94, suffix: "%", icon: "Milestone" }
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Advanced Computational Lab",
    category: "academic",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    description: "Equipped with specialized high-compute rigs, giving students complete leverage for ML design and visual engineering."
  },
  {
    id: "g2",
    title: "Annual Science & Innovations Fair",
    category: "event",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
    description: "Students demonstrating functional autonomous prototypes and mechanical designs during the annual innovation fair."
  },
  {
    id: "g3",
    title: "Modern Glass Facade Campus Area",
    category: "campus",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800",
    description: "Interactive common hubs built with visual transparency to inspire horizontal collaborations and creative talks."
  },
  {
    id: "g4",
    title: "Modern Physics Experiment Center",
    category: "academic",
    image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&q=80&w=800",
    description: "Hands-on calibration of advanced laser optics, optics tables, and molecular spectra equipment."
  },
  {
    id: "g5",
    title: "State-of-the-Art Research Library",
    category: "campus",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800",
    description: "Curating over 25,000 academic items, publications, international journals, and digital workspace slots."
  },
  {
    id: "g6",
    title: "Extra-Curricular Basketball Finals",
    category: "activity",
    image: "https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&q=80&w=800",
    description: "Building physical endurance and strong team bonds is structured equally with our academic programs."
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Aaditya Bhandari",
    role: "Alumni",
    program: "+2 Computer Science",
    content: "Arniko was not just a college; it was a launchpad. The tech-focus and programming workshops allowed me to learn React and Python even before entering university, giving me a massive headstart. Today I work as a Software Architect.",
    image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: "t2",
    name: "Dr. Samradhi Shrestha",
    role: "Alumni",
    program: "+2 Science (Biology)",
    content: "The rigorous coaching at Arniko Foundation preparation classes was key to my success. I secured 100% scholarship in Ministry of Education medical seats on my first attempt. The mentors are outstanding and dedicated.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    rating: 5
  },
  {
    id: "t3",
    name: "Devendra Raj Regmi",
    role: "Parent",
    program: "Grade XII Management",
    content: "As a parent, I am highly satisfied with the visual, holistic development of my son. He has started a student enterprise simulation inside the campus, and his presentation and business leadership skills have soared immensely.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
    rating: 5
  }
];
