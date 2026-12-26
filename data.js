/* ==========================================================================
   PORTFOLIO DATA — Shaurya Khatri ("Logic & Lens")
   Add new Projects, Short Films, Awards, Gallery Frames, Workshops, or Roles
   directly in the arrays below.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  portrait: {
    // Swap to './assets/images/portrait.jpg' once your portrait photograph is placed in assets/images/
    src: './assets/images/portrait-fallback.svg',
    alt: 'Portrait of Shaurya Khatri framed inside an optical orbital ring'
  },

  coreValues: [
    {
      index: '01',
      title: 'Innovation',
      description: 'Turning first-principles engineering into practical, field-ready prototypes that solve everyday problems.'
    },
    {
      index: '02',
      title: 'Curiosity',
      description: 'Questioning how circuits, algorithms, and cinema lenses behave beneath the surface until theory clicks.'
    },
    {
      index: '03',
      title: 'Environmental Awareness',
      description: 'Designing solar-backed automation and conservation-minded systems tailored for real agricultural impact.'
    },
    {
      index: '04',
      title: 'Precision',
      description: 'Approaching both microcontroller pinouts and 24fps optical framing with disciplined, repeatable craft.'
    }
  ],

  skills: [
    {
      category: 'Technical & Engineering',
      code: 'ENG · 01',
      items: [
        'Arduino & Embedded Systems',
        'ESP32 · BLE · Wi-Fi Web Server Control',
        'AI Models & Sensor Integration (ATL Lab)',
        'IoT Prototype Engineering',
        'Robotics Design & Assembly',
        'Solar / Renewable Energy Integration',
        'Web Development (HTML, CSS, JS)',
        'C++ & Python'
      ]
    },
    {
      category: 'Creative & Visual Arts',
      code: 'VIS · 02',
      items: [
        'Cinematography & Film Direction',
        'Screenplay Writing (National Award-winning)',
        'Documentary & Cultural Filmmaking',
        'Hybrid Mirrorless Camera Systems',
        'Nature & Portrait Photography',
        'Digital Poster Design',
        'Composition, Light & Motion',
        'Visual Storytelling'
      ]
    },
    {
      category: 'Leadership & Soft Skills',
      code: 'LDR · 03',
      items: [
        'Technical Incharge & Event Management',
        'School Media Management (Assistant Media Captain)',
        'ATL Lab Peer Mentoring',
        'Cross-disciplinary Collaboration',
        'Problem-solving under Constraints',
        'Research & Technical Documentation',
        'Public Speaking',
        'Entrepreneurial Thinking'
      ]
    }
  ],

  academics: [
    {
      index: '01 / INSTITUTION',
      title: 'Sunbeam School Mughalsarai',
      description: 'CBSE Board, Varanasi Division, Uttar Pradesh. Balancing rigorous STEM academics with ATL Lab prototyping and media leadership.',
      tag: 'VARANASI DIVISION · UP'
    },
    {
      index: '02 / CURRENT STREAM',
      title: 'Class XI · PCM + CS',
      description: 'Physics, Chemistry, Mathematics, and Computer Science alongside focused preparation as a JEE Aspirant.',
      tag: 'JEE ASPIRANT · 2025–26'
    },
    {
      index: '03 / CLASS X BOARD HIGHLIGHTS',
      title: 'Science, Data Science & CS',
      description: 'CBSE Class X Board — Distinction-level passion in Science, Data Science, and Computer Science.',
      tag: 'CBSE FOUNDATION'
    }
  ],

  flagshipProject: {
    id: 'aiis',
    code: 'FLAGSHIP · 04.1',
    overview: 'An intelligent off-grid irrigation system uniting ESP32/Arduino controllers, Soil Moisture & DHT11 sensors, an AI predictive decision engine, solar power, and a local real-time web dashboard requiring no external app.',
    specs: [
      { key: 'Controllers', val: 'ESP32 / Arduino' },
      { key: 'Telemetry', val: 'Soil Moisture + DHT11' },
      { key: 'Power Architecture', val: 'Solar Off-Grid Array' },
      { key: 'Interface', val: 'Zero-App Local Web Server' }
    ],
    pillars: [
      {
        index: '01',
        title: 'Automated Sensing',
        description: 'Continuous soil moisture and ambient temperature-humidity acquisition via calibrated field probes.'
      },
      {
        index: '02',
        title: 'AI Decision Engine',
        description: 'Predictive hydration logic weighing moisture thresholds against micro-climate evaporation trends.'
      },
      {
        index: '03',
        title: 'Renewable Energy Integration',
        description: 'Autonomous solar-charged power rail engineered for deployment in remote agricultural plots.'
      },
      {
        index: '04',
        title: 'Real-time Web Dashboard',
        description: 'On-device Wi-Fi dashboard served directly from ESP32 — instant telemetry without mobile app installs.'
      }
    ],
    visuals: [
      {
        src: './assets/images/projects/aiis-prototype.svg',
        alt: 'AiiS off-grid solar irrigation hardware prototype setup',
        label: 'FIG 01 · PROTOTYPE SETUP',
        spec: 'ESP32 + SOLAR RIG'
      },
      {
        src: './assets/images/projects/aiis-circuit.svg',
        alt: 'AiiS embedded circuit schematic connecting ESP32, DHT11, soil moisture sensor, and relay',
        label: 'FIG 02 · CIRCUIT SCHEMATIC',
        spec: 'GPIO + MPPT TOPOLOGY'
      }
    ],
    impact: 'Built to conserve freshwater and eliminate guesswork irrigation across small-scale Indian farms through low-cost, solar-autonomous intelligence.'
  },

  /* Expandable Project Grid — append new robotics, IoT, or web builds here:
     {
       id: 'custom-build',
       code: 'BUILD · 04.X',
       title: 'Project Title',
       description: 'Concise engineering summary and architecture.',
       tags: ['ESP32', 'C++', 'ATL LAB']
     }
  */
  projects: [
    {
      id: 'humanoid-zonal',
      code: 'ROBOTICS · 04.2',
      title: 'Mini Humanoid Kinematics',
      description: 'Multi-servo articulated bipedal assembly and gait calibration developed during Techradiance’24 × Techfest IIT Bombay Zonal Merit.',
      tags: ['ROBOTICS', 'SERVO CONTROL', 'IIT BOMBAY ZONAL']
    },
    {
      id: 'atl-sensor-nodes',
      code: 'EMBEDDED · 04.3',
      title: 'ATL Lab BLE & Wi-Fi Telemetry Nodes',
      description: 'Rapid prototyping bench of low-power ESP32 wireless sensor modules built and peer-mentored at Atal Tinkering Lab.',
      tags: ['ESP32', 'BLE / WI-FI', 'ATL LAB']
    },
    {
      id: 'logic-and-lens',
      code: 'WEB ARCH · 04.4',
      title: 'Logic & Lens Portfolio Engine',
      description: 'Zero-build vanilla HTML5, CSS3, and GSAP ScrollTrigger optical choreography crafted at 60fps with modular data architecture.',
      tags: ['HTML5 / CSS3', 'VANILLA JS', 'GSAP 3']
    }
  ],

  /* Short Films — Supports type: 'video' (.mp4), 'youtube' (embed URL or ID),
     'drive' (Google Drive /preview URL), or 'slate' (editorial preview before media upload) */
  films: [
    {
      id: 'bharat-milap',
      reel: 'REEL 01',
      type: 'slate',
      src: '', // e.g. './assets/films/bharat-milap.mp4' or 'https://www.youtube.com/embed/VIDEO_ID'
      poster: './assets/films/film-01-poster.svg',
      title: 'Famous Bharat Milap of Varanasi',
      award: 'Best Screenplay · INTACH Filmit India 2024–25',
      genre: 'Cultural Documentary',
      runtime: '04:42',
      credits: 'Direction · Screenplay · Cinematography',
      synopsis: 'An intimate observational documentary tracing centuries-old community ritual, torchlit processions, and quiet human devotion at Varanasi’s historic Bharat Milap.'
    },
    {
      id: 'nepali-temple',
      reel: 'REEL 02',
      type: 'slate',
      src: '', // e.g. './assets/films/nepali-temple.mp4' or Google Drive preview URL
      poster: './assets/films/film-02-poster.svg',
      title: 'Nepali Temple in Banaras',
      award: 'Best Unique Story · INTACH Filmit India',
      genre: 'Heritage Documentary',
      runtime: '04:15',
      credits: 'Story · Cinematography · Edit',
      synopsis: 'Exploring the terracotta and carved-wood craftsmanship of Lalita Ghat’s Kathwala Temple — a rare Himalayan architectural sanctuary overlooking the Ganga.'
    },
    {
      id: 'upcoming-slot',
      reel: 'REEL 03',
      type: 'slate',
      src: '', // Drop local .mp4 path, YouTube ID, or Google Drive /preview link here
      poster: './assets/films/film-03-poster.svg',
      title: 'Upcoming Short Film Slot',
      award: 'In Production · 2026 Slate',
      genre: 'Narrative / Documentary',
      runtime: 'TBA',
      credits: 'Writer · Director · DP',
      synopsis: 'Pre-configured screening slot ready for local .mp4 playback, YouTube embed, or Google Drive preview inside js/data.js.'
    }
  ],

  awards: [
    {
      index: '01',
      title: 'IIT Bombay Zonal Merit — Mini Humanoid Workshop',
      issuer: "Techradiance'24 × Techfest IIT Bombay",
      year: 'Nov 2023',
      category: 'Robotics & Merit',
      image: './assets/images/certificates/cert-01.svg',
      detail: 'Awarded Zonal Merit recognition in the Mini Humanoid Robotics Workshop organized under Techradiance’24 in association with Techfest IIT Bombay.'
    },
    {
      index: '02',
      title: 'Best Screenplay — INTACH Filmit India 2024–25',
      issuer: 'INTACH Filmit India (National)',
      year: '2024–25',
      category: 'National Film Award',
      image: './assets/images/certificates/cert-02.svg',
      detail: 'National honour for Best Screenplay for the cultural documentary "Famous Bharat Milap of Varanasi".'
    },
    {
      index: '03',
      title: 'Best Unique Story — INTACH Filmit India',
      issuer: 'INTACH Filmit India (National)',
      year: '2024–25',
      category: 'National Film Award',
      image: './assets/images/certificates/cert-03.svg',
      detail: 'National recognition for Best Unique Story for the heritage documentary "Nepali Temple in Banaras".'
    },
    {
      index: '04',
      title: 'SHUNYA 8.0 Movie Making — High Commendation',
      issuer: 'Metacognition Triathlon',
      year: '2024',
      category: 'Filmmaking',
      image: './assets/images/certificates/cert-04.svg',
      detail: 'High Commendation distinction in Movie Making at SHUNYA 8.0 Metacognition Triathlon.'
    },
    {
      index: '05',
      title: 'Srijanyam Art & Design Fest',
      issuer: 'The Assam Valley School',
      year: '2024',
      category: 'Photography & Poster Design',
      image: './assets/images/certificates/cert-05.svg',
      detail: 'Inter-school visual arts recognition in Photography and Digital Poster Design at Srijanyam Art & Design Fest.'
    },
    {
      index: '06',
      title: 'Arduino Programming Certification',
      issuer: 'STEMROBO Technologies',
      year: 'Oct 2022',
      category: 'Embedded Systems',
      image: './assets/images/certificates/cert-06.svg',
      detail: 'Completed hands-on microcontroller programming, sensor interfacing, and embedded automation training.'
    },
    {
      index: '07',
      title: 'Technical Incharge Appointment',
      issuer: 'Sunbeam School Mughalsarai',
      year: '2023–24',
      category: 'Leadership',
      image: './assets/images/certificates/cert-07.svg',
      detail: 'Official school appointment leading AV systems, stage technical operations, and digital event production for 2023–24.'
    },
    {
      index: '08',
      title: 'Student Collaborator — Abhivyakti-2024 & Shunya',
      issuer: 'Folk Art Mela & Shunya Programs',
      year: '2024',
      category: 'Event Collaboration',
      image: './assets/images/certificates/cert-08.svg',
      detail: 'Recognized for cross-event technical and visual media collaboration across Abhivyakti-2024 Folk Art Mela and Shunya programs.'
    },
    {
      index: '09',
      title: 'Guinness World Record Attempt',
      issuer: 'Tinker Time Aeronautics Lesson',
      year: 'ATL Record',
      category: 'STEM Milestone',
      image: './assets/images/certificates/cert-09.svg',
      detail: 'Participated in the Guinness World Record attempt for the largest Tinker Time Aeronautics Lesson.'
    }
  ],

  gallery: [
    {
      index: '01',
      title: 'Architectural Grandeur',
      spec: '24mm · f/4.0 · 1/500s',
      caption: 'Symmetry and limestone geometry carved under harsh midday light.',
      src: './assets/images/gallery/frame-01.svg'
    },
    {
      index: '02',
      title: 'Vast Horizons',
      spec: '35mm · f/8.0 · 1/1000s',
      caption: 'Minimalist horizon lines where stillness overtakes scale.',
      src: './assets/images/gallery/frame-02.svg'
    },
    {
      index: '03',
      title: 'Academic Focus',
      spec: '50mm · f/1.4 · 1/125s',
      caption: 'Quiet concentration framed in shallow depth of field.',
      src: './assets/images/gallery/frame-03.svg'
    },
    {
      index: '04',
      title: 'Sacred Entry',
      spec: '50mm · f/2.0 · 1/250s',
      caption: 'Ancient Banaras thresholds holding centuries of passage.',
      src: './assets/images/gallery/frame-04.svg'
    },
    {
      index: '05',
      title: 'Light & Shadow',
      spec: '85mm · f/1.8 · 1/640s',
      caption: 'Directional sunbeams slicing across deep architectural shadow.',
      src: './assets/images/gallery/frame-05.svg'
    },
    {
      index: '06',
      title: "Nature's Detail",
      spec: '85mm · f/2.8 · 1/320s',
      caption: 'Botanical texture isolated at close optical working distance.',
      src: './assets/images/gallery/frame-06.svg'
    },
    {
      index: '07',
      title: 'Twilight Silhouettes',
      spec: '35mm · f/2.0 · 1/160s',
      caption: 'Amber dusk settling behind dark structural forms.',
      src: './assets/images/gallery/frame-07.svg'
    },
    {
      index: '08',
      title: 'River Vistas',
      spec: '24mm · f/5.6 · 1/400s',
      caption: 'Wide-angle stillness along the ghats and drifting riverbanks.',
      src: './assets/images/gallery/frame-08.svg'
    }
  ],

  leadership: {
    roles: [
      {
        period: 'CURRENT · ONGOING',
        title: 'Assistant Media Captain',
        description: 'Directing photography, documentary coverage, and editorial visual communication at Sunbeam School Mughalsarai.'
      },
      {
        period: '2023 – 2024',
        title: 'Technical Incharge',
        description: 'Managed stage audio-visual engineering, live technical routing, and event infrastructure across flagship school programs.'
      },
      {
        period: 'ONGOING · ATL',
        title: 'ATL Lab Active Member & Peer Mentor',
        description: 'Guiding younger students through Arduino, ESP32 sensor integration, circuit debugging, and prototype iteration.'
      }
    ],
    events: [
      { name: 'Shunya 7.0', role: 'Event Collaboration & Media', date: 'Apr 15, 2025' },
      { name: 'Abhivyakti-2024', role: 'Folk Art Mela Collaborator', date: 'Dec 08, 2024' },
      { name: 'Shunya 2024', role: 'Technical & Media Support', date: 'Oct 27, 2024' }
    ]
  },

  workshops: [
    {
      date: 'OCT 1–5, 2022',
      title: 'Arduino Programming',
      org: 'STEMROBO',
      description: 'Foundational embedded C++ logic, sensor calibration, and microcontroller hardware interfacing.'
    },
    {
      date: 'NOV 19–20, 2023',
      title: 'Mini Humanoid Workshop',
      org: "Techradiance'24 · IIT Bombay",
      description: 'Bipedal humanoid assembly, servo kinematics, and Zonal Merit recognition.'
    },
    {
      date: 'DEC 24–27, 2023',
      title: 'Kreative League',
      org: 'IIT Bombay Campus',
      description: 'Four-day residential innovation sprint exploring design thinking and rapid engineering on campus.'
    },
    {
      date: 'JUL 23, 2024',
      title: 'Startup Innovation Workshop',
      org: 'Sunbeam School Mughalsarai',
      description: 'Translating technical prototypes into viable problem-solving ventures and pitch architectures.'
    }
  ],

  vision: {
    shortTermGoals: [
      {
        num: '01',
        title: 'JEE Preparation & IIT / NIT Admission',
        description: 'Mastering Physics, Chemistry, and Mathematics to pursue undergraduate engineering at a premier institute.'
      },
      {
        num: '02',
        title: 'Open Source Engineering Projects',
        description: 'Publishing reproducible hardware schematics, ESP32 firmware, and agricultural automation tools for peers.'
      },
      {
        num: '03',
        title: 'Full Short Film Production',
        description: 'Directing and shooting a long-form narrative/documentary short with complete optical and sound design.'
      },
      {
        num: '04',
        title: 'AI/ML & Embedded Certifications',
        description: 'Deepening edge-AI inference capabilities for microcontroller and sustainable robotics deployments.'
      }
    ],
    manifesto: 'To stand at the intersection of intelligent machines and human storytelling — building sustainable systems that serve communities while capturing their lived truth through cinema.',
    impactTags: [
      'Sustainable Agri-Tech',
      'Edge AI & Robotics',
      'Embedded IoT Systems',
      'Cultural Documentary',
      'Visual Storytelling',
      'STEM Peer Mentorship'
    ]
  }
};
