import { Project, EducationItem, Certification, SkillCategory } from './types';

export const PROFILE = {
  name: "Feeza Afzal",
  title: "Graphic Designer, Web Developer & Content Writer",
  subTitle: "Computer Science Undergraduate at Government College Women University Sialkot",
  avatarUrl: "https://plain-eeur-prod-public.komododecks.com/202612/13/dOZVA5uqBDWZuDDkXpfH/image.jpg",
  email: "pixelperfecter1234@gmail.com",
  linkedin: "https://www.linkedin.com/in/feeza-afzal-72482b395",
  instagram: "https://www.instagram.com/feezaafzal?lqvp=MWduZzJvaHgzeTN4Zg==",
  phone: "+92 309 1688705",
  languages: ["English", "Urdu", "Punjabi"],
  bio: "Dedicated Computer Science undergraduate at Government College Women University Sialkot (GCWUS), with hands-on experience as a graphic designer, web developer, print-on-demand illustrator, freelance content writer, and home tutor. Skilled at turning ideas into clean, professional digital designs, websites, and written content, and passionate about combining technical and creative skills to build engaging user experiences."
};

export const PROJECTS: Project[] = [
  {
    id: "fluxora",
    title: "FLUXORA",
    tagline: "Every Format. One Intelligent Workspace.",
    description: "An intelligent web platform for file conversion, compression, enhancement and media transformation, bringing everything into one clean workspace.",
    longDescription: "Every Format. One Intelligent Workspace. An intelligent web platform for file conversion, compression, enhancement and media transformation, bringing everything into one clean workspace.",
    thumbnailUrl: "https://plain-eeur-prod-public.komododecks.com/202611/30/WUbTgs6cNHvLUmJhY5xW/image.png",
    tags: ["Web App", "Vercel"],
    projectUrl: "https://fluxora-coral.vercel.app/",
    isExternal: true,
    category: "web"
  },
  {
    id: "usb-rescue-ai",
    title: "USB Rescue AI",
    tagline: "Local Disk Image & File Recovery",
    description: "A browser-based utility for inspecting USB disk images and recovering deleted or lost files. It uses binary signature carving to reconstruct files from .img, .dd and .raw images, all locally and non-destructively, so no data is ever uploaded.",
    longDescription: "Local Disk Image & File Recovery. A browser-based utility for inspecting USB disk images and recovering deleted or lost files. It uses binary signature carving to reconstruct files from .img, .dd and .raw images, all locally and non-destructively, so no data is ever uploaded.",
    thumbnailUrl: "https://plain-eeur-prod-public.komododecks.com/202611/30/oXtw2zR4rgBSC7FBL5se/image.png",
    tags: ["Web App", "File Recovery", "Privacy-First", "Vercel"],
    projectUrl: "https://usb-rescue.vercel.app/",
    isExternal: true,
    category: "web"
  },
  {
    id: "xeron-fitness",
    title: "XERON",
    tagline: "Compete Without Limits",
    description: "A bold, performance-driven fitness website built around the idea of competing without limits, with a high-energy design and a responsive experience across devices.",
    longDescription: "Compete Without Limits. A bold, performance-driven fitness website built around the idea of competing without limits, with a high-energy design and a responsive experience across devices.",
    thumbnailUrl: "https://plain-eeur-prod-public.komododecks.com/202607/23/S2H4Mmx90OSHnV1vEq3V/image.jpg",
    tags: ["Web App", "Fitness", "Responsive Design", "Vercel"],
    projectUrl: "https://xeronfitness.vercel.app/",
    isExternal: true,
    category: "web"
  },
  {
    id: "xeron-sports",
    title: "Xeron Sports",
    description: "Live website built for a premium sports goods manufacturer & exporter based in Sialkot. Designed and developed a professional business website showcasing products, company profile, and export services.",
    longDescription: "A comprehensive digital solution built for a professional sports manufacturing firm in Sialkot. The website details their extensive catalog, features a secure client inquiry form, and is fully optimized for speed, performance, and international search presence. Highlighted their manufacturing processes and certifications to build B2B trust.",
    thumbnailUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEE_nXIteFIau10acFeO_8-7S-A_R8ep-NO3e_1KZXEA&s=10",
    tags: ["React", "Tailwind CSS", "Vite", "B2B Website", "Responsive Design"],
    projectUrl: "https://xeron-mauve.vercel.app/",
    isExternal: true,
    category: "web"
  },
  {
    id: "teepublic-store",
    title: "TeePublic Design Store — SFA",
    description: "A collection of 45+ original graphic designs sold as merchandise (t-shirts, hoodies, stickers, and phone cases) showcasing illustration skills.",
    longDescription: "A curated digital store featuring over 45 custom graphic illustrations. The designs span trending aesthetics including kawaii animal characters, detailed anime illustrations, cyberpunk typography, and cozy cottagecore themes. The project demonstrates full understanding of digital vector formats, color separations, and print-on-demand layout standards.",
    thumbnailUrl: "https://img.magnific.com/free-photo/online-purchase-payment-commerce-concept_53876-123952.jpg?semt=ais_hybrid&w=740&q=80",
    tags: ["Illustration", "Digital Art", "Vector Graphic", "Print-on-Demand", "E-Commerce"],
    projectUrl: "https://tee.pub/lic/b2iJ486NGDA",
    isExternal: true,
    category: "design"
  },
  {
    id: "medium-blog",
    title: "Blog & Content Writing — Medium",
    description: "Articles and blog posts published on Medium, showcasing strong written communication, content strategy, and storytelling skills.",
    longDescription: "A portfolio of published articles showcasing technical and creative writing. Topics focus on emerging technologies, design methodologies, and personal growth. Each piece displays an ability to synthesize complex technological ideas into engaging, highly readable, and SEO-optimized essays.",
    thumbnailUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaLAl4oXn8rqvheXVjcnK8lv_xArXgM7zL0mzeGueDX_5ZV1yxvOOHRw4&s=10",
    tags: ["Content Strategy", "Medium Writing", "SEO Blogging", "Storytelling", "Research"],
    projectUrl: "https://medium.com/@pixelperfecter1234",
    isExternal: true,
    category: "writing"
  },
  {
    id: "brand-identity",
    title: "Brand Identity & Social Media Kit",
    description: "A graphic design project showcasing logo design, social media post templates, and marketing collateral created for small business clients.",
    longDescription: "A complete visual identity package developed using Canva and professional mockups. The project includes a vector-compatible primary logo, customized Instagram/Facebook post templates, color palette guidelines, and unified typography kits. Tailored to help small business owners establish a consistent visual presence.",
    thumbnailUrl: "https://picsum.photos/seed/brandidentity/800/600",
    tags: ["Canva", "Logo Design", "Social Media Kit", "Branding", "Marketing Assets"],
    isExternal: false,
    category: "design"
  },
  {
    id: "ebook-design",
    title: "Published eBook Design",
    description: "Cover and interior layout design for a self-published book distributed through Amazon Kindle Direct Publishing (KDP).",
    longDescription: "An end-to-end publishing layout project. Designed a high-impact, high-contrast book cover optimized for Amazon KDP search grids. Formatted the interior pages, ensuring proper margins, professional serif typography, Chapter headers, and clean page numbers according to standard publishing grids.",
    thumbnailUrl: "https://blog.bookbaby.com/wp-content/uploads/2025/10/bb-blog-kdp.jpg",
    tags: ["Amazon KDP", "Book Cover", "Page Layout", "Typography", "Self-Publishing"],
    projectUrl: "https://tinyurl.com/yk56kvuw",
    isExternal: true,
    category: "design"
  },
  {
    id: "university-event",
    title: "University Event Branding",
    description: "Event posters, schedules, and promotional graphics created while managing events at Government College Women University Sialkot.",
    longDescription: "A collection of campus-wide promotional collateral designed for academic seminars and cultural events at GCWUS. Developed high-visibility flyers, social media announcement banners, and printing schedules that improved student turnout. Handled printing logistics and layout guidelines for physical display boards.",
    thumbnailUrl: "https://picsum.photos/seed/university/800/600",
    tags: ["Event Design", "Posters", "GCWUS", "Promotion Banners", "Layout Design"],
    isExternal: false,
    category: "design"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "Government College Women University Sialkot (GCWUS)",
    period: "In Progress",
    grade: "Ongoing",
    description: "Deepening theoretical foundations in algorithms, software engineering, databases, and computer networks, while actively applying technical skills in web projects."
  },
  {
    degree: "Intermediate in Pre-Engineering",
    institution: "Army Public School & College System",
    period: "Completed",
    grade: "Grade A",
    description: "Excelled in Mathematics, Physics, and Chemistry, establishing a strong analytical background."
  },
  {
    degree: "Matriculation (Computer Science)",
    institution: "Army Public School & College System",
    period: "Completed",
    grade: "Grade A+",
    description: "Foundational coursework in computer systems, mathematics, and science."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "nsdp-certified-affiliate-partner",
    name: "Certified NSDP Affiliate Partner",
    issuer: "Naujawan Skills Development Program (NSDP)",
    year: "2026",
    issueDate: "18 December 2026",
    category: "education",
    badgeIcon: "award",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/21/4GGQtMTLnmcejpK3Qxdy/image.png",
    description: "Certificate of Completion for completing the NSDP Learn & Earn Program and passing its final assessment, issued by the Naujawan Skills Development Program (NSDP) (Certificate No. NSDP-CA-TAP8N9NK, Partner Code NSDP-V3BPPG)."
  },
  {
    id: "google-cybersecurity-professional-certificate",
    name: "Google Cybersecurity",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/pTeDkv570raNRcxYMZUx/image.png",
    description: "Professional Certificate for completing nine Google-developed courses covering Python, Linux, SQL, Security Information and Event Management (SIEM) tools, Intrusion Detection Systems (IDS), and cybersecurity risk mitigation."
  },
  {
    id: "google-ai-essentials-specialization",
    name: "Google AI Essentials",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/q8UNxiCjvMRXYopDVF1F/image.png",
    description: "Specialization certificate for completing five Google-developed courses focused on building practical AI skills, using AI tools responsibly, and improving workflow productivity."
  },
  {
    id: "google-tools-of-the-trade-linux-and-sql",
    name: "Tools of the Trade: Linux and SQL",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 3, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/FIT47hRDe3G5eUrSGN5e/image.png",
    description: "Course certificate for successfully completing Tools of the Trade: Linux and SQL, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-accelerate-your-job-search-with-ai",
    name: "Accelerate Your Job Search with AI",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 15, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/n3npe7MqNgW7VfWeg6SK/image.png",
    description: "Course certificate for successfully completing Accelerate Your Job Search with AI, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-automate-cybersecurity-tasks-with-python",
    name: "Automate Cybersecurity Tasks with Python",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/6Y4Gl0TwmJ7ZlDtDEkYa/image.png",
    description: "Course certificate for successfully completing Automate Cybersecurity Tasks with Python, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-assets-threats-and-vulnerabilities",
    name: "Assets, Threats, and Vulnerabilities",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 14, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/HOonht9M7xoULjlXHIWH/image.png",
    description: "Course certificate for successfully completing Assets, Threats, and Vulnerabilities, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-sound-the-alarm-detection-and-response",
    name: "Sound the Alarm: Detection and Response",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 12, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/u6djkdwyWPRvGfqfk6MW/image.png",
    description: "Course certificate for successfully completing Sound the Alarm: Detection and Response, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-use-ai-responsibly",
    name: "Use AI Responsibly",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/0bDYoiV3EdHCru2XRtYM/image.png",
    description: "Course certificate for successfully completing Use AI Responsibly, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-put-it-to-work-prepare-for-cybersecurity-jobs",
    name: "Put It to Work: Prepare for Cybersecurity Jobs",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/ivUIwVpF4Ih6pVzyAlvF/image.png",
    description: "Course certificate for successfully completing Put It to Work: Prepare for Cybersecurity Jobs, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-stay-ahead-of-the-ai-curve",
    name: "Stay Ahead of the AI Curve",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/M5M9zZrQqSFg2jeldT0A/image.png",
    description: "Course certificate for successfully completing Stay Ahead of the AI Curve, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-maximize-productivity-with-ai-tools",
    name: "Maximize Productivity With AI Tools",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/7RHCjm6SFpwZLGzGrhvw/image.png",
    description: "Course certificate for successfully completing Maximize Productivity With AI Tools, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-discover-the-art-of-prompting",
    name: "Discover the Art of Prompting",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/J1Lrl7VVd9lxsvLnAWOF/image.png",
    description: "Course certificate for successfully completing Discover the Art of Prompting, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-introduction-to-ai",
    name: "Introduction to AI",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 16, 2026",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202612/16/CzDitKIo0TMndHVWsofK/image.png",
    description: "Course certificate for successfully completing Introduction to AI, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-connect-and-protect-networks-security",
    name: "Connect and Protect: Networks and Network Security",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Dec 1, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://s3.amazonaws.com/coursera_assets/meta_images/generated/CERTIFICATE_LANDING_PAGE/CERTIFICATE_LANDING_PAGE~VZ8X1J05KL27/CERTIFICATE_LANDING_PAGE~VZ8X1J05KL27.jpeg",
    description: "Course certificate for successfully completing Connect and Protect: Networks and Network Security, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "alibaba-cloud-ai-hackathon-2026",
    name: "Alibaba Cloud AI Hackathon Pakistan 2026",
    issuer: "Alibaba Cloud, Cognix & University of Central Punjab",
    year: "2026",
    issueDate: "17 October 2026",
    category: "competitions",
    badgeIcon: "trophy",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/dG4bvdOEhGytg5mL1Boc/image.jpg",
    description: "Certificate of Participation for taking part in the Lahore Regional Technical Evaluation at the Alibaba Cloud AI Hackathon Pakistan 2026, presenting the healthcare project CareSync on 17 October 2026 at University of Central Punjab, Lahore."
  },
  {
    id: "international-peace-summit-2026",
    name: "1st International Peace Summit 2026",
    issuer: "IHRC-RFT (International Human Rights Commission Relief Fund Trust)",
    year: "2026",
    issueDate: "20–21 September 2026",
    category: "education",
    badgeIcon: "award",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/RKZE8r6cSaFQYOSGQQIC/image.jpg",
    description: "Certificate of Participation recognizing valuable participation and dedicated efforts in making the 1st International Peace Summit 2026 in Istanbul, Turkey a success."
  },
  {
    id: "combine-linkedin-profile",
    name: "Building an Effective LinkedIn Profile",
    issuer: "Combine Foundation",
    year: "2026",
    issueDate: "November 19, 2026",
    category: "education",
    badgeIcon: "award",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/pcdiJuwx2tKhg9TvWEIF/image.jpg",
    description: "Certificate of Participation for actively participating in Building an Effective LinkedIn Profile on 18 November 2026 as part of the Combine Foundation Youth Leadership Program."
  },
  {
    id: "google-foundations-cybersecurity",
    name: "Foundations of Cybersecurity",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Nov 7, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/NF44cNk4Tn06EZUPQ7sp/image.jpg",
    description: "Course certificate for successfully completing Foundations of Cybersecurity, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-foundations-project-management",
    name: "Foundations of Project Management",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Nov 7, 2026",
    category: "education",
    badgeIcon: "graduationCap",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/h43WMxBvvykw4yFrPSpO/image.jpg",
    description: "Course certificate for successfully completing Foundations of Project Management, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "google-play-it-safe-security-risks",
    name: "Play It Safe: Manage Security Risks",
    issuer: "Google / Coursera",
    year: "2026",
    issueDate: "Nov 15, 2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202611/21/VJZnq7ttzgwfs5js7UlL/image.png",
    description: "Course certificate for successfully completing Play It Safe: Manage Security Risks, an online course authorized by Google and offered through Coursera."
  },
  {
    id: "act-ai",
    name: "ACT AI — National AI Training Programme",
    issuer: "AI SKILLBRIDGE / HEC / NAVTTC",
    year: "2026",
    issueDate: "2026",
    category: "ai_tech",
    badgeIcon: "cpu",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/Jzpd0kJwafVr7d9JOsS7/image.png",
    description: "National artificial intelligence training program covering core AI concepts, practical machine learning workflows, and intelligent system frameworks."
  },
  {
    id: "daisc-techquest",
    name: "DAISC TechQuest-AI Quiz Competition",
    issuer: "DAISC Pakistan & MS9 Consulting",
    year: "2026",
    issueDate: "2026",
    category: "competitions",
    badgeIcon: "trophy",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/H2sQzJkGG9m1NTtPVFLT/image.png",
    description: "Honored achievement in the DAISC TechQuest AI Quiz Competition evaluating mastery in artificial intelligence, technology innovation, and problem solving."
  },
  {
    id: "quizoff-2026",
    name: "QuizOff 2026: India's Biggest AI Quiz",
    issuer: "CampusCrew & Unstop",
    year: "2026",
    issueDate: "2026",
    category: "competitions",
    badgeIcon: "trophy",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/QT6aab7CFXSVrFGBQ5ah/image.png",
    description: "Competitive achievement in nationwide AI knowledge, algorithmic logic, and artificial intelligence trivia competition."
  },
  {
    id: "graphic-blogging-marketing",
    name: "Graphic Designing, Blogging & Digital Marketing",
    issuer: "RACHNA INSTITUTE OF TECHNICAL EDUCATION (RITE)",
    year: "2025",
    issueDate: "2025",
    category: "design",
    badgeIcon: "palette",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/OVVkqf7qQgW4zgMqMG7O/image.jpg",
    description: "Technical professional certification covering brand identity design, web graphic assets, content blogging, and digital marketing strategy."
  },
  {
    id: "graphic-design-essentials",
    name: "Graphic Design Essentials",
    issuer: "CANVA DESIGN SCHOOL",
    year: "2025",
    issueDate: "2025",
    category: "design",
    badgeIcon: "layout",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/b0G4D5n3D9Q9mqWKQrAH/image.png",
    description: "Core principles of graphic composition, visual hierarchy, typography pairing, color psychology, and layout balance."
  },
  {
    id: "hcd-guide",
    name: "The Field Guide to Human-Centered Design",
    issuer: "CANVA DESIGN SCHOOL",
    year: "2025",
    issueDate: "2025",
    category: "design",
    badgeIcon: "sparkles",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/AAZefAVJca9DDj3v4BxY/image.png",
    description: "User research techniques, empathy mapping, rapid prototyping, problem definition, and human-centered design frameworks."
  },
  {
    id: "ai-classroom",
    name: "AI in the Classroom",
    issuer: "CANVA DESIGN SCHOOL",
    year: "2025",
    issueDate: "2025",
    category: "ai_tech",
    badgeIcon: "bot",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/YaePA52mRqkEtgIX2HBh/image.png",
    description: "Implementation of artificial intelligence and generative visual tools to enhance educational technology and digital presentation."
  },
  {
    id: "teacher-essentials",
    name: "Teacher Essentials",
    issuer: "CANVA DESIGN SCHOOL",
    year: "2025",
    issueDate: "2025",
    category: "education",
    badgeIcon: "graduationCap",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/UwDvfErsl2wIt0wEe0Di/image.png",
    description: "Instructional design, visual pedagogy, educational content architecture, and interactive learning media."
  },
  {
    id: "freelancing-course",
    name: "Freelancing Course",
    issuer: "Innovista Learn Easy",
    year: "2025",
    issueDate: "2025",
    category: "education",
    badgeIcon: "award",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/mVT1axOaKVQdngrzyLJn/image.png",
    description: "Professional freelance business management, client communications, project proposal drafting, and digital service branding."
  },
  {
    id: "awakene-science-medal",
    name: "AwakeneN — National Science Talent Hunt Medal",
    issuer: "National Competition",
    year: "2022",
    issueDate: "2022",
    category: "competitions",
    badgeIcon: "trophy",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/14/Jhmn3fYeNW7h6r3K626r/image.jpg",
    description: "National science talent hunt medal and honor recognition celebrating excellence in scientific inquiry, problem solving, and talent identification."
  },
  {
    id: "responsible-student",
    name: "Certificate of Responsible Student",
    issuer: "APSACS",
    year: "2019",
    issueDate: "2019",
    category: "education",
    badgeIcon: "award",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/10/BipOsKwEuVISaJmqBIvQ/image.jpg",
    description: "Institutional honor award recognizing high moral character, academic discipline, responsibility, and student leadership at APSACS."
  },
  {
    id: "relay-race-sports-gala",
    name: "3rd Position — Relay Race (Sports Gala)",
    issuer: "Army Public School and College Kohat Cantt",
    year: "2016",
    issueDate: "2016",
    category: "competitions",
    badgeIcon: "trophy",
    imageUrl: "https://plain-eeur-prod-public.komododecks.com/202608/14/IMAZXiVUi8FIvtP4XPYT/image.jpg",
    description: "Sportsmanship and athletics achievement securing 3rd Position in the Relay Race event during the annual Sports Gala at Army Public School and College Kohat Cantt."
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Design & Technical",
    skills: [
      "Graphic Design (Canva, Mockups, Digital Assets)",
      "Web Development (HTML, CSS, React, JS/TS)",
      "Print-on-Demand Design (TeePublic)",
      "Blog Writing & Content Strategy",
      "C++ Programming & OOP Concepts",
      "Microsoft Word, Excel & PowerPoint",
      "Amazon KDP Publishing & Formatting",
      "Digital Marketing & Basic SEO"
    ]
  },
  {
    title: "Soft Skills",
    skills: [
      "Excellent Verbal & Written Communication",
      "Teaching & Mentoring (Home Tutor experience)",
      "Leadership & Team Coordination",
      "Logical Problem Solving",
      "Time Management & Goal Setting",
      "Adaptability & Quick Learning",
      "Event Planning & Organization (GCWUS Events)"
    ]
  }
];
