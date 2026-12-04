/**
 * Central Portfolio Configuration for Sangeeth N
 * ---------------------------------------------------------------------------
 * Edit this file to update personal copy, add new projects or publications,
 * attach external links (GitHub, LinkedIn, Google Scholar, PDFs), or update
 * teaching & certification records. Both index.html and cv.html read from here.
 */
window.PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Sangeeth N — CS Assistant Professor & Systems Technologist",
    description:
      "Portfolio of Sangeeth N, Assistant Professor of Computer Science in Trivandrum with industry experience at Infosys and Amazon, M.Tech (9.44 CGPA), UGC-NET qualification, and research in NLIDB and Hidden Markov Models.",
    monogram: "SN",
    year: "2026"
  },

  person: {
    name: "Sangeeth N",
    role: "Assistant Professor in Computer Science",
    secondaryRole: "Researcher & Former Software Systems Engineer",
    location: "Trivandrum, Kerala, India",
    email: "sangeeth90@gmail.com",
    portrait: {
      src: "assets/images/sangeeth-portrait.jpg",
      alt: "Portrait photograph of Sangeeth N",
      width: 163,
      height: 201
    },
    availabilityNote: "Open to academic collaborations, research dialogue, technical mentoring, and guest lectures.",
    languages: ["English", "Malayalam", "Tamil"],
    /**
     * Add your public profile links below when ready.
     * Any entry with a valid `url` automatically appears in the Contact section and CV.
     */
    profiles: [
      {
        label: "GitHub",
        handle: "Add GitHub URL in data/portfolio.js",
        url: null
      },
      {
        label: "LinkedIn",
        handle: "Add LinkedIn URL in data/portfolio.js",
        url: null
      },
      {
        label: "Google Scholar",
        handle: "Add Google Scholar URL in data/portfolio.js",
        url: null
      }
    ],
    /**
     * Optional public PDF résumé path (keep private phone/DOB/address redacted before publishing).
     * Leave null to use the built-in clean Printable CV page (cv.html).
     */
    publicCvPdfUrl: null
  },

  hero: {
    eyebrow: "COMPUTER SCIENCE EDUCATOR · TRIVANDRUM, INDIA",
    headline: "Teaching systems thinking. Researching how language meets data.",
    summary:
      "Assistant Professor of Computer Science at Marian Engineering College since 2018, combining eight-plus years of university teaching with production engineering roots at Infosys and Amazon Development Centre.",
    primaryCta: {
      label: "Explore Selected Work",
      href: "#work"
    },
    secondaryCta: {
      label: "Contact & Credentials",
      href: "#contact"
    },
    highlights: [
      { label: "M.Tech CSE (SCT)", value: "9.44 CGPA" },
      { label: "National Eligibility", value: "UGC-NET" },
      { label: "Best GATE Rank", value: "AIR 3641" },
      { label: "Industry Foundations", value: "Infosys · Amazon" }
    ]
  },

  anchorStrip: [
    { period: "2018 – Present", title: "Marian Engineering College", role: "Assistant Professor, CSE" },
    { period: "2016 – 2018", title: "MESITAM, Chathannoor", role: "Assistant Professor, CSE" },
    { period: "Apr – Oct 2015", title: "Amazon Development Centre", role: "Support Engineer Intern" },
    { period: "2011 – 2013", title: "Infosys Limited", role: "Systems Engineer" }
  ],

  work: [
    {
      id: "hmm-information-extraction",
      index: "01",
      category: "Research",
      year: "Oct 2015",
      venue: "ICSCTI Conference",
      title: "Information Extraction from Relational Databases Using HMM",
      shortSummary:
        "Conference paper modeling probabilistic information extraction from relational schemas using Hidden Markov Models.",
      problem:
        "Conventional relational database access requires precise SQL syntax and schema familiarity, creating a barrier for non-technical users seeking targeted facts.",
      approach:
        "Formulated sequence-state modeling with Hidden Markov Models (HMM) to map natural query tokens onto relational attributes and structured extraction paths.",
      contribution:
        "Authored and presented the paper at the International Conference on Soft Computing Techniques and Implementations (ICSCTI), October 2015.",
      outcome:
        "Peer-reviewed conference presentation documenting probabilistic state transitions for relational information extraction.",
      stack: ["Hidden Markov Models", "Relational Databases", "Information Extraction", "SQL"],
      artifactLabel: "RESEARCH PLATE · ICSCTI 2015",
      diagramType: "hmm",
      screenshot: null,
      links: {
        paperUrl: null,
        repoUrl: null
      }
    },
    {
      id: "nlidb-exhaustive-study",
      index: "02",
      category: "Research",
      year: "Apr 2015",
      venue: "IJCAER · Vol. 2, Issue 02",
      title: "An Exhaustive Study on NLIDB Systems and Their Challenges",
      shortSummary:
        "Published journal survey analyzing Natural Language Interface to Database architectures, ambiguities, and schema-mapping limits.",
      problem:
        "Natural Language Interfaces to Databases (NLIDB) struggle with lexical ambiguity, modifier attachment, quantifier scoping, and domain portability across schemas.",
      approach:
        "Conducted a systematic literature review comparing pattern-matching, syntax-based, semantic-grammar, and intermediate-representation NLIDB pipelines.",
      contribution:
        "Synthesized architectural trade-offs and open research bottlenecks in a journal publication in the International Journal of Computer and Advanced Engineering Research (IJCAER).",
      outcome:
        "Published in Vol. 2, Issue 02 (April 2015), forming the theoretical foundation for subsequent HMM-based extraction work.",
      stack: ["NLIDB", "Computational Linguistics", "Schema Mapping", "Database Theory"],
      artifactLabel: "JOURNAL SURVEY · IJCAER 2015",
      diagramType: "nlidb",
      screenshot: null,
      links: {
        paperUrl: null,
        repoUrl: null
      }
    },
    {
      id: "enterprise-j2ee-data-systems",
      index: "03",
      category: "Engineering",
      year: "2011 – 2015",
      venue: "Infosys & Amazon Foundations",
      title: "Enterprise Java (J2EE) & Relational Data Systems",
      shortSummary:
        "Industry engineering foundation spanning enterprise Java web tiers, Oracle/DB2 relational databases, and production support operations.",
      problem:
        "Enterprise software systems require dependable separation between presentation, business logic, and relational persistence under real operational SLAs.",
      approach:
        "Applied layered J2EE web patterns (JSP, JSF, Hibernate) paired with Oracle SQL/PLSQL and IBM DB2 relational modeling across training and enterprise engagements.",
      contribution:
        "Served as Systems Engineer at Infosys Limited (2011–2013), completed Infosys Java J2EE & Oracle SQL/PLSQL project certifications, earned IBM DB2 certification, and worked as Support Engineer Intern at Amazon Development Centre (2015).",
      outcome:
        "Built practical troubleshooting and enterprise architecture fluency that now informs undergraduate Systems, OOP, and DBMS instruction.",
      stack: ["Java J2EE", "JSP / JSF", "Hibernate", "Oracle SQL/PLSQL", "IBM DB2"],
      artifactLabel: "SYSTEMS ARCHITECTURE · J2EE / RDBMS",
      diagramType: "j2ee",
      screenshot: null,
      links: {
        paperUrl: null,
        repoUrl: null
      }
    },
    {
      id: "cse-mentorship-technoblaze",
      index: "04",
      category: "Academic",
      year: "2012 – Present",
      venue: "Marian · MESITAM · Edge · Yqube",
      title: "CS Curriculum Mentoring & Technoblaze Technical Fest",
      shortSummary:
        "Sustained undergraduate Computer Science instruction, GATE/programming coaching, and student technical event leadership.",
      problem:
        "Engineering students often encounter core CS subjects—programming, databases, and systems—as disconnected theory rather than cohesive problem-solving tools.",
      approach:
        "Combined patient step-by-step explanations, structured lab mentoring, and competitive exam rigor (informed by five GATE qualifications and UGC-NET) with hands-on college technical programming.",
      contribution:
        "Taught core B.Tech CSE subjects and Java at Edge and Yqube Techno Solutions (2012–2015), served as Assistant Professor at MESITAM (2016–2018) and Marian Engineering College (2018–present), and organized Technoblaze twice at college level.",
      outcome:
        "Ongoing academic mentorship helping students connect foundational Computer Science concepts with software craft.",
      stack: ["Pedagogy", "C / C++ / Java", "DBMS & OS", "Technical Leadership"],
      artifactLabel: "ACADEMIC PRACTICE · MENTORSHIP",
      diagramType: "mentorship",
      screenshot: null,
      links: {
        paperUrl: null,
        repoUrl: null
      }
    }
  ],

  about: {
    heading: "Grounded in engineering practice. Dedicated to clarity in the classroom.",
    paragraphs: [
      "I am an Assistant Professor of Computer Science based in Trivandrum, Kerala. My path into academia grew directly out of industry work—first as a Systems Engineer at Infosys Limited and later as a Support Engineer Intern at Amazon Development Centre—alongside years of tutoring B.Tech CSE and Java students.",
      "In the classroom, I value patience, attentive listening, and structured explanation. Whether unpacking relational algebra, Java web architectures, or operating system internals, my goal is to turn intimidating abstractions into concepts students can reason through with confidence.",
      "My academic research focuses on bridging human language and structured data through Natural Language Interfaces to Databases (NLIDB) and Hidden Markov Models, complemented by continuing professional training in Deep Learning, IoT & Cloud Architecture, and Free Open Source Software."
    ],
    principles: [
      {
        title: "Explanation-First Pedagogy",
        detail: "Breaking complex CS theory into clear mental models backed by real engineering examples."
      },
      {
        title: "Industry-Informed Rigour",
        detail: "Bringing production discipline from Infosys and Amazon into undergraduate project supervision."
      },
      {
        title: "Continuous Technical Study",
        detail: "Five-time GATE qualifier (reaching AIR 3641 in 2019) and active participant in Deep Learning, Cloud, and FOSS programmes."
      }
    ]
  },

  skillGroups: [
    {
      index: "01",
      category: "Programming Languages",
      description: "Core languages taught and applied across academic and enterprise contexts.",
      items: [
        { name: "Java / J2EE", note: "Core & Enterprise" },
        { name: "C & C++", note: "Systems & DSA" },
        { name: "SQL / PLSQL", note: "Relational Querying" },
        { name: ".NET", note: "Application Dev" },
        { name: "Python", note: "Working Foundation" },
        { name: "PHP & Shell Scripting", note: "Working Foundation" }
      ]
    },
    {
      index: "02",
      category: "Web & Enterprise Stack",
      description: "Server-side Java frameworks, markup standards, and ORM persistence.",
      items: [
        { name: "JSP & JSF", note: "Java Web Tier" },
        { name: "Hibernate", note: "ORM Persistence" },
        { name: "HTML & CSS", note: "Web Standards" },
        { name: "XML", note: "Structured Data" }
      ]
    },
    {
      index: "03",
      category: "Databases & Operating Systems",
      description: "Relational database platforms and Unix/Linux system environments.",
      items: [
        { name: "Oracle Database", note: "SQL / PLSQL Certified" },
        { name: "IBM DB2", note: "Certified Professional" },
        { name: "MySQL", note: "Relational Store" },
        { name: "Ubuntu & Unix", note: "Kernel & OS Basics" },
        { name: "Microsoft Windows", note: "Desktop & Lab Env" }
      ]
    },
    {
      index: "04",
      category: "Tooling, Academic & Soft Craft",
      description: "Development environments, scientific typesetting, and teaching strengths.",
      items: [
        { name: "LaTeX", note: "Academic Publishing" },
        { name: "Eclipse & NetBeans", note: "Java IDEs" },
        { name: "Toad & PuTTY", note: "DB & SSH Tooling" },
        { name: "Classroom Instruction", note: "Patience & Clarity" },
        { name: "Event Organization", note: "Technoblaze (2×)" }
      ]
    }
  ],

  experience: [
    {
      period: "Jul 2018 – Present",
      role: "Assistant Professor",
      organization: "Marian Engineering College",
      location: "Trivandrum, Kerala",
      type: "Academic",
      summary: "Faculty member in Computer Science & Engineering since 16 July 2018; also organized the college-level technical fest Technoblaze twice."
    },
    {
      period: "Jan 2016 – Jul 2018",
      role: "Assistant Professor",
      organization: "MESITAM, Chathannoor",
      location: "Kollam, Kerala",
      type: "Academic",
      summary: "Delivered undergraduate Computer Science coursework and laboratory instruction from 8 January 2016 to 13 July 2018."
    },
    {
      period: "Apr 2015 – Oct 2015",
      role: "Support Engineer Intern",
      organization: "Amazon Development Centre Pvt. Ltd.",
      location: "India",
      type: "Industry",
      summary: "Completed engineering internship supporting production workflows and technical issue resolution."
    },
    {
      period: "2012 – 2015",
      role: "B.Tech CSE & Java Tutor",
      organization: "Edge (edge.net.in) & Yqube Techno Solutions Pvt. Ltd.",
      location: "Kerala",
      type: "Mentoring",
      summary: "Taught core B.Tech Computer Science subjects at Edge and Java programming at Yqube alongside postgraduate study."
    },
    {
      period: "Sep 2011 – Sep 2013",
      role: "Systems Engineer",
      organization: "Infosys Limited",
      location: "India",
      type: "Industry",
      summary: "Worked as Systems Engineer for two years following completion of Infosys Java J2EE and Oracle SQL/PLSQL certifications."
    }
  ],

  education: [
    {
      year: "2015",
      degree: "M.Tech in Computer Science",
      institution: "SCT College of Engineering, Pappanamcode",
      score: "9.44 CGPA"
    },
    {
      year: "2011",
      degree: "B.Tech in Computer Science",
      institution: "Marian Engineering College, Kazhakuttam",
      score: "7.91 CGPA"
    },
    {
      year: "2007",
      degree: "Plus Two (Higher Secondary)",
      institution: "St. Mary's Higher Secondary School, Pattom",
      score: "85.5%"
    },
    {
      year: "2005",
      degree: "Class 10 (SSLC)",
      institution: "Sarvodaya Vidyalaya, Nalanchira, Trivandrum",
      score: "93%"
    }
  ],

  certifications: [
    {
      badge: "UGC-NET",
      title: "Qualified UGC-NET for Assistant Professor",
      issuer: "University Grants Commission · Dec 2015"
    },
    {
      badge: "IBM DB2",
      title: "IBM DB2 Certified Professional",
      issuer: "IBM"
    },
    {
      badge: "INFOSYS",
      title: "Java J2EE Project Completion & Oracle SQL/PLSQL",
      issuer: "Infosys Certified Courses"
    },
    {
      badge: "FDP · 2018",
      title: "AICTE-ISTE Refresher Programme on Deep Learning",
      issuer: "College of Engineering, Muttathara · Dec 2018"
    },
    {
      badge: "FDP · 2018",
      title: "Internet of Things and Cloud Architecture",
      issuer: "Trivandrum · Jul 2018"
    },
    {
      badge: "FDP · 2017",
      title: "FOSS (Free Open Source Software)",
      issuer: "Trivandrum · Dec 2017"
    }
  ],

  gateHistory: [
    { year: "2019", score: "537", air: "3641" },
    { year: "2017", score: "458", air: "5465" },
    { year: "2015", score: "419", air: "7910" },
    { year: "2012", score: "311", air: "21681" },
    { year: "2011", score: "465", air: "6547" }
  ]
};
