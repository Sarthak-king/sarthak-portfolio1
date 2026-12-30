/**
 * =========================================================================
 *  PORTFOLIO CONFIGURATION — EDIT EVERYTHING HERE
 * =========================================================================
 *  All personal details, projects, skills, education, interests, images,
 *  resume path, and social links live in this single file so you can
 *  update your portfolio anytime without touching component code.
 */

export const siteConfig = {
  brandLogo: 'Sarthak.',
  fullName: 'Sarthak Choudhary',
  firstName: 'Sarthak',
  roleLine:
    'Electronics & Communication Engineering Student | Technology Enthusiast | Aspiring Engineer',
  location: 'India',
  expectedGraduation: '2028',
  availabilityBadge: 'B.Tech ECE · RGPV · Class of 2028',

  // Path to your profile photo inside /public/images/ (e.g. '/images/profile.jpg').
  // Leave as null to display the minimalist studio placeholder frame.
  profileImage: '/images/profile-sarthak.png',
  profileImageAlt: 'Sarthak Choudhary — Electronics and Communication Engineering Student',

  // Path to your resume PDF inside /public/resume/.
  // Replace the file at /public/resume/Sarthak_Choudhary_Resume.pdf with your own anytime.
  resumeUrl: '/resume/Sarthak_Choudhary_Resume.pdf',
  resumeFileName: 'Sarthak_Choudhary_Resume.pdf',

  hero: {
    greeting: "Hi, I'm",
    headline: 'Sarthak Choudhary.',
    subtitle:
      'Electronics & Communication Engineering Student | Technology Enthusiast | Aspiring Engineer',
    intro:
      'Exploring the intersection of electronics, technology and innovation. Building practical solutions and continuously learning new skills.',
    primaryCta: 'View My Projects',
    secondaryCta: 'Download Resume',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],

  /**
   * SOCIAL & CONTACT PLACEHOLDERS
   * Replace each `url` / `value` with your real details and set `isPlaceholder: false`.
   */
  socialLinks: [
    {
      id: 'email',
      label: 'Email',
      displayValue: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
      isPlaceholder: true,
      note: 'Replace with your email address in src/data/portfolioData.js',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/your-profile',
      href: '',
      isPlaceholder: true,
      note: 'Add your LinkedIn profile URL in src/data/portfolioData.js',
    },
    {
      id: 'github',
      label: 'GitHub',
      displayValue: 'github.com/your-username',
      href: '',
      isPlaceholder: true,
      note: 'Add your GitHub profile URL in src/data/portfolioData.js',
    },
  ],

  contactForm: {
    // Optional: paste a Formspree or Web3Forms endpoint here to receive live submissions.
    // Example: 'https://formspree.io/f/yourFormId'
    endpoint: '',
    heading: "Let's Connect and Build Something Great.",
    description:
      "Whether you'd like to discuss electronics projects, emerging technologies, collaboration ideas, or just say hello — feel free to drop a message.",
  },

  about: {
    eyebrow: '01 / About Me',
    title: 'Curious about how things work — from circuits to intelligent systems.',
    paragraphs: [
      "I'm Sarthak Choudhary, an undergraduate student pursuing a B.Tech in Electronics and Communication Engineering at Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), India, expecting to graduate in 2028.",
      'My curiosity sits right where hardware meets software. Alongside core coursework in digital electronics, electronic devices, and communication systems, I enjoy exploring emerging technologies, artificial intelligence tools, and practical programming.',
      'I learn best by building. Whether setting up a wireless LoRa link between two ESP32 microcontrollers or designing an interactive MATLAB application, every project teaches me to think systematically, troubleshoot patiently, and keep improving.',
    ],
    highlights: [
      {
        label: 'Focus Area',
        value: 'Hardware × Software',
        detail: 'Embedded systems, wireless links & practical tools',
      },
      {
        label: 'Academic Path',
        value: 'B.Tech ECE',
        detail: 'RGPV · Expected 2028',
      },
      {
        label: 'Mindset',
        value: 'Learn by Building',
        detail: 'Experimenting, iterating & sharing knowledge',
      },
      {
        label: 'Based In',
        value: 'India',
        detail: 'Open to learning & collaborative projects',
      },
    ],
    pillars: [
      {
        title: 'Engineering Foundation',
        description:
          'Strengthening fundamentals in electronic devices, digital logic, microcontrollers, and modern communication principles.',
      },
      {
        title: 'Hands-On Exploration',
        description:
          'Turning classroom theory into working prototypes using platforms like ESP32, LoRa modules, Arduino IDE, and MATLAB.',
      },
      {
        title: 'Future-Focused Growth',
        description:
          'Staying curious about artificial intelligence, software fundamentals, and how thoughtful engineering solves real-world problems.',
      },
    ],
  },

  skillCategories: [
    {
      id: 'electronics',
      title: 'Electronics & Communication',
      subtitle: 'Core academic subjects and hardware fundamentals currently in progress.',
      accent: 'blue',
      skills: [
        {
          name: 'Digital Electronics',
          level: 'Developing',
          description: 'Logic gates, Boolean algebra, combinational & sequential circuits.',
        },
        {
          name: 'Electronic Devices',
          level: 'Developing',
          description: 'Semiconductor fundamentals, diodes, transistors, and circuit behavior.',
        },
        {
          name: 'Microcontrollers',
          level: 'Learning',
          description: 'GPIO interfacing, sensor communication, and embedded prototyping basics.',
        },
        {
          name: 'Wireless Communication',
          level: 'Learning',
          description: 'RF link concepts, long-range LoRa messaging, and signal exchange.',
        },
        {
          name: 'Communication Systems',
          level: 'Foundation',
          description: 'Modulation fundamentals, signal transmission, and transceiver concepts.',
        },
      ],
    },
    {
      id: 'programming-tools',
      title: 'Programming & Tools',
      subtitle: 'Software environments and modern tools I use while building and learning.',
      accent: 'violet',
      skills: [
        {
          name: 'MATLAB',
          level: 'Developing',
          description: 'Basic scripting, visualization, and interactive App Designer interfaces.',
        },
        {
          name: 'Arduino IDE',
          level: 'Developing',
          description: 'Firmware sketches, library integration, serial debugging & board setup.',
        },
        {
          name: 'ESP32',
          level: 'Learning',
          description: 'Microcontroller setup, OLED displays, and wireless module interfacing.',
        },
        {
          name: 'Basic Programming',
          level: 'Learning',
          description: 'Core logic, control flow, problem-solving, and structured code habits.',
        },
        {
          name: 'AI Tools',
          level: 'Exploring',
          description: 'Using modern AI workflows responsibly for research, learning & productivity.',
        },
      ],
    },
  ],

  /**
   * PROJECTS
   * Add a new object to this array anytime — the grid and detail modal update automatically.
   * For real photos later, place an image in /public/images/ and set `image: '/images/your-file.jpg'`.
   */
  projects: [
    {
      id: 'lora-emergency-comm',
      index: '01',
      featured: true,
      category: 'Hardware & Wireless Systems',
      filterCategory: 'Hardware & Wireless',
      demoType: 'lora',
      title: 'LoRa-Based Emergency Communication System',
      shortDescription:
        'A wireless emergency communication system using ESP32 and SX1278 LoRa modules. It allows two devices to exchange predefined SOS messages wirelessly, display received messages on OLED screens, and send acknowledgement responses.',
      fullDescription:
        'Built to explore reliable peer-to-peer wireless communication without relying on cellular networks or Wi-Fi infrastructure. Two ESP32-based nodes paired with SX1278 LoRa transceivers exchange predefined SOS alert packets, visualize incoming status messages clearly on integrated OLED displays, and return acknowledgement signals to confirm message delivery.',
      image: null, // Optional: e.g. '/images/project-lora.jpg'
      artworkType: 'lora',
      tags: ['ESP32', 'SX1278 LoRa', 'OLED', 'Arduino IDE', 'Wireless Communication'],
      status: 'Academic Project',
      year: 'Ongoing / Built',
      highlights: [
        'Point-to-point wireless SOS message transmission using SX1278 LoRa modules',
        'Real-time message rendering and delivery status on onboard OLED screens',
        'Two-way acknowledgement response confirming packet reception',
        'Structured around ESP32 microcontrollers programmed via Arduino IDE',
      ],
      links: {
        github: '', // Add your GitHub repo URL here when ready
        demo: '',   // Add a demo video or docs URL here when ready
      },
    },
    {
      id: 'matlab-gui-calculator',
      index: '02',
      featured: false,
      category: 'Software & GUI Development',
      filterCategory: 'Software & GUI',
      demoType: 'matlab',
      title: 'MATLAB GUI Calculator',
      shortDescription:
        'A graphical calculator application developed using MATLAB App Designer with an interactive interface for mathematical calculations.',
      fullDescription:
        'An interactive desktop calculator designed inside MATLAB App Designer to strengthen hands-on familiarity with event-driven GUI development, callback functions, input handling, and clean interface layout for everyday mathematical operations.',
      image: null, // Optional: e.g. '/images/project-matlab.jpg'
      artworkType: 'matlab',
      tags: ['MATLAB', 'App Designer', 'GUI Development'],
      status: 'Academic Project',
      year: 'Built',
      highlights: [
        'Interactive graphical layout created with MATLAB App Designer',
        'Responsive button callbacks for clean mathematical expression handling',
        'Focused on clear visual hierarchy, usability, and error-safe input flow',
        'Practical introduction to desktop engineering tools and UI logic',
      ],
      links: {
        github: '', // Add your GitHub repo URL here when ready
        demo: '',   // Add a demo video or screenshot URL here when ready
      },
    },
  ],

  education: [
    {
      id: 'rgpv-btech',
      degree: 'B.Tech – Electronics and Communication Engineering',
      institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV)',
      location: 'India',
      period: 'Expected Graduation: 2028',
      status: 'Currently Pursuing',
      summary:
        'Building a strong undergraduate foundation across electronics, circuits, microcontrollers, signal processing, and communication systems while exploring software and emerging technologies alongside coursework.',
      coursework: [
        'Digital Electronics',
        'Electronic Devices',
        'Communication Systems',
        'Microcontrollers',
        'Wireless Communication',
        'MATLAB & Engineering Tools',
      ],
    },
  ],

  interests: [
    {
      id: 'ai',
      icon: 'Sparkles',
      title: 'Artificial Intelligence',
      description:
        'Understanding how intelligent tools and machine learning models are reshaping modern engineering and everyday workflows.',
    },
    {
      id: 'embedded',
      icon: 'Cpu',
      title: 'Electronics & Embedded Systems',
      description:
        'Designing and tinkering with microcontroller-based circuits that bridge physical hardware and digital logic.',
    },
    {
      id: 'wireless',
      icon: 'Radio',
      title: 'Wireless Communication',
      description:
        'Exploring how RF modules, protocols, and low-power networks carry reliable information across distances.',
    },
    {
      id: 'innovation',
      icon: 'Lightbulb',
      title: 'Technology & Innovation',
      description:
        'Following breakthroughs in consumer hardware, developer tooling, and impactful engineering ideas.',
    },
    {
      id: 'programming',
      icon: 'Code2',
      title: 'Programming',
      description:
        'Sharpening problem-solving skills and learning how clean software brings hardware projects to life.',
    },
    {
      id: 'content',
      icon: 'Clapperboard',
      title: 'Content Creation',
      description:
        'Documenting tech discoveries, project learnings, and creative ideas in clear, engaging formats.',
    },
  ],

  footer: {
    tagline: 'Designed with curiosity and passion for technology.',
    copyrightName: 'Sarthak Choudhary',
  },
};
