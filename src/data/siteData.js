/**
 * ============================================================================
 * CENTRALIZED ACADEMIC SITE DATA (English & Bangla)
 * ============================================================================
 * Edit this file to update your profile, links, research, publications,
 * teaching, CV, or news without touching any React component code.
 *
 * Quick Tips:
 * 1. Profile Photo: Place your headshot in `public/profile.jpg` (square image works best).
 *    If no image is found, a clean academic monogram avatar is displayed automatically.
 * 2. CV PDF: Place your CV PDF in `public/cv.pdf` to enable the Download CV button.
 * 3. External Links: Replace any placeholder '#' URLs in `socialLinks` or publications
 *    with your actual Google Scholar, ORCID, LinkedIn, ResearchGate, PDF, or GitHub URLs.
 * ============================================================================
 */

export const siteConfig = {
  // Path to headshot inside the /public folder (e.g., '/profile.jpg')
  profileImage: "/profile.jpg",
  // Path to downloadable CV PDF inside the /public folder (e.g., '/cv.pdf')
  cvPdfPath: "/cv.pdf",
  // Contact info (shared across languages)
  email: "shahidul.du.geb@gmail.com",
  phone: "+8801572104998",
  websiteUrl: "https://shahidul-tashin.github.io",

  // Update these URLs with your exact academic profile links
  socialLinks: {
    googleScholar:
      "https://scholar.google.com/citations?user=a1NxTHcAAAAJ&hl=en", // TODO: Replace with your Google Scholar profile URL
    github: "https://github.com/shahidul-tashin",
    linkedin: "https://www.linkedin.com/in/msi-tashin/",
    orcid: "https://orcid.org/0009-0005-2540-6159", //
    researchGate:
      "https://www.researchgate.net/profile/Md-Islam-Tashin?ev=hdr_xprf", //
    email: "mailto:shahidul.du.geb@gmail.com",
  },
};

export const siteContent = {
  en: {
    nav: {
      brandName: "Shahidul Islam Tashin",
      links: [
        { to: "/", label: "About" },
        { to: "/research", label: "Research" },
        { to: "/publications", label: "Publications" },
        { to: "/teaching", label: "Teaching" },
        { to: "/cv", label: "CV" },
        { to: "/contact", label: "Contact" },
      ],
      themeLight: "Light",
      themeDark: "Dark",
      langToggleLabel: "বাংলা",
    },

    hero: {
      name: "Md Shahidul Islam",
      title: [
        "M.Sc. in Computer Science & Engineering — Jahangirnagar University",
        "M.S. (Thesis) in Genetic Engineering & Biotechnology — University of Dhaka",
        "B.S. (Honours) in Genetic Engineering & Biotechnology — University of Dhaka",
      ],
      statusBadge:
        "Prospective PhD Applicant · AI for Healthcare & Medical Imaging",
      bio: [
        "I am a Master of Science student and Graduate Research Assistant in the Department of Computer Science and Engineering at Jahangirnagar University (CGPA 4.00/4.00), advised by Prof. Dr. Musfique Anwar. I hold an interdisciplinary background with prior B.Sc. and M.Sc. degrees in Genetic Engineering and Biotechnology from the University of Dhaka.",
        "My research focuses on Explainable Multimodal Artificial Intelligence for Healthcare, Medical Image Analysis, and Computational Biology. Currently, I am developing an interpretable multimodal framework integrating abdominal CT, MRCP imaging, and clinical radiology text for gallbladder cancer detection. I am actively seeking PhD opportunities to advance trustworthy AI in medicine and biomedical discovery.",
      ],
      location: "Dhaka, Bangladesh",
      downloadCv: "Download CV",
      viewResearch: "Explore Research",
    },

    sections: {
      researchInterests: "Research Interests",
      news: "Latest News...",
      selectedPublications: "Selected Publications & Manuscripts",
      viewAllPublications: "View all publications & presentations →",
      researchPageTitle: "Research",
      researchPageSubtitle:
        "Bridging machine learning, medical imaging, and biomedical sciences to build clinically interpretable AI systems.",
      currentResearchTitle: "Current & Past Research Projects",
      skillsTitle: "Technical & Research Skills",
      publicationsPageTitle: "Publications & Presentations",
      publicationsPageSubtitle:
        "Peer-reviewed journal articles, manuscripts in preparation, and scientific conference presentations.",
      journalPublications: "Journal Publications",
      manuscriptsInPrep: "Manuscripts in Preparation",
      conferencePresentations: "Conference & Poster Presentations",
      teachingPageTitle: "Teaching & Outreach",
      teachingPageSubtitle:
        "A decade of academic instruction, curriculum design, mentorship, and public science communication.",
      teachingExperience: "Academic Teaching & Institutional Leadership",
      outreachTitle: "Public Lectures & Science Outreach",
      cvPageTitle: "Curriculum Vitae",
      cvPageSubtitle:
        "Education, research experience, professional background, honors, and technical expertise.",
      printCv: "Print CV",
      downloadPdf: "Download PDF",
      educationTitle: "Education",
      researchExpTitle: "Research Experience",
      professionalExpTitle: "Professional Experience",
      honorsTitle: "Honors & Awards",
      contactPageTitle: "Contact",
      contactPageSubtitle:
        "Open to PhD opportunities, research collaborations in AI for Healthcare & Medical Imaging, and academic discussions.",
      copyEmail: "Copy Email",
      copied: "Copied",
      copyBibtex: "BibTeX",
      bibtexCopied: "BibTeX Copied",
      pdfLabel: "PDF",
      codeLabel: "Code",
      preprintLabel: "Preprint",
      advisorLabel: "Advisor",
      thesisLabel: "Thesis",
      courseworkLabel: "Relevant Coursework",
      prerequisitesLabel: "CS Prerequisites",
      statusInPrep: "In Preparation",
      statusPublished: "Published",
      allFilter: "All",
    },

    researchInterests: [
      "AI for Healthcare",
      "Medical Image Analysis",
      "Explainable AI (XAI)",
      "Multimodal Learning",
      "Computational Biology",
      "Computer Vision",
      "Deep Learning",
      "Clinical NLP",
    ],

    news: [
      {
        date: "Dec 2026",
        text: "Actively applying for PhD programs in Computer Science, Biomedical Informatics, and AI for Healthcare.",
      },
      {
        date: "Jan–Feb 2027",
        text: "Targeting submission of two first-author manuscripts on Explainable Multimodal AI and a curated CT/MRCP dataset for gallbladder cancer detection.",
      },
      {
        date: "Sep 2025",
        text: "Started M.Sc. in Computer Science & Engineering and joined as Graduate Research Assistant at Jahangirnagar University under Prof. Dr. Musfique Anwar (current CGPA: 4.00/4.00).",
      },
      {
        date: "2015–2025",
        text: "Co-founded and led iNSPiRE Academic and Admission Care across two districts, delivering 5,000+ Mathematics lectures and mentoring thousands of students into DU and JU.",
      },
      {
        date: "Mar 2016",
        text: "Won Champion at the DNA Day Scientific Poster Presentation Competition, Faculty of Biological Sciences, University of Dhaka, and published research in Dhaka University Journal of Biological Sciences.",
      },
    ],

    publications: [
      {
        id: "gallbladder-xai-2027",
        category: "manuscript",
        selected: true,
        title:
          "An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images, and Clinical Text",
        authors: [
          "Islam, M.S.",
          "Ahammed, B.",
          "Chowdhury, E.A.",
          "Islam, M.E.",
          "Anwar, M.M.",
        ],
        highlightAuthor: "Islam, M.S.",
        venue: "Manuscript in preparation (Target submission: January 2027)",
        year: "2027",
        status: "in_prep",
        summary:
          "Integrates patient-level abdominal CT and MRCP scans with clinical radiology reports through an interpretable multimodal deep learning architecture for clinically grounded gallbladder cancer detection.",
        pdfUrl: "", // Add link once preprint/PDF is ready
        codeUrl: "https://github.com/shahidul-tashin", // Update with exact repo URL when public
        bibtex: `@unpublished{islam2027gallbladder_xai,
  author = {Islam, Md Shahidul and Ahammed, B. and Chowdhury, E. A. and Islam, M. E. and Anwar, M. M.},
  title  = {An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images, and Clinical Text},
  note   = {Manuscript in preparation, target submission January 2027},
  year   = {2027}
}`,
      },
      {
        id: "gallbladder-dataset-2027",
        category: "manuscript",
        selected: true,
        title:
          "A Curated Abdominal CT and MRCP Imaging Dataset for Gallbladder Cancer Detection: Collection, Annotation, and Characterization",
        authors: [
          "Islam, M.S.",
          "Ahammed, B.",
          "Chowdhury, E.A.",
          "Islam, M.E.",
          "Anwar, M.M.",
        ],
        highlightAuthor: "Islam, M.S.",
        venue: "Manuscript in preparation (Target submission: February 2027)",
        year: "2027",
        status: "in_prep",
        summary:
          "Introduces a carefully collected, curated, and annotated patient-level multimodal medical imaging dataset combining abdominal CT, MRCP scans, and corresponding radiology reports.",
        pdfUrl: "",
        codeUrl: "https://github.com/shahidul-tashin",
        bibtex: `@unpublished{islam2027gallbladder_dataset,
  author = {Islam, Md Shahidul and Ahammed, B. and Chowdhury, E. A. and Islam, M. E. and Anwar, M. M.},
  title  = {A Curated Abdominal CT and MRCP Imaging Dataset for Gallbladder Cancer Detection: Collection, Annotation, and Characterization},
  note   = {Manuscript in preparation, target submission February 2027},
  year   = {2027}
}`,
      },
      {
        id: "colour-blindness-2016",
        category: "journal",
        selected: true,
        title: "Prevalence of Colour Blindness in Young Bangladeshis",
        authors: ["Md Shahidul Islam", "Roy, P.", "Shehreen, S."],
        highlightAuthor: "Md Shahidul Islam",
        venue:
          "Dhaka University Journal of Biological Sciences, Vol. 25, pp. 201–205",
        year: "2016",
        status: "published",
        summary:
          "Epidemiological and genetic investigation characterizing the prevalence and distribution of colour vision deficiency among young Bangladeshi cohorts.",
        pdfUrl: "#", // TODO: Add direct journal PDF or DOI link
        codeUrl: "",
        bibtex: `@article{islam2016prevalence,
  author  = {Islam, Md Shahidul and Roy, Proyash and Shehreen, S.},
  title   = {Prevalence of Colour Blindness in Young Bangladeshis},
  journal = {Dhaka University Journal of Biological Sciences},
  volume  = {25},
  pages   = {201--205},
  year    = {2016}
}`,
      },
    ],

    presentations: [
      {
        title:
          "Go Green | Get Algae: Prospects of microalgal biofuel and bioremediation using indigenous strains under Bangladesh climatic conditions",
        event: "DNA Day Scientific Poster Presentation Competition",
        location: "University of Dhaka, Bangladesh",
        date: "Mar 2016",
        award: "Champion",
      },
      {
        title: "Food Cultivation Management in Coastal Areas with Saline Soils",
        event: "Intra-University Environment Presentation Competition by DU",
        location: "Dhaka, Bangladesh",
        date: "Jun 2014",
        award: "1st Runner-up",
      },
      {
        title: "New Hope For Life | In vitro Organogenesis",
        event: "AIUB-MPH DQS-SSMC 1st Global Health Festival",
        location: "Dhaka, Bangladesh",
        date: "Jun 2014",
        award: "2nd Runner-up",
      },
    ],

    researchProjects: [
      {
        role: "Graduate Research Assistant (M.Sc. Thesis)",
        institution:
          "Department of Computer Science and Engineering, Jahangirnagar University",
        location: "Dhaka, Bangladesh",
        period: "Sep 2025 – Present",
        advisor: "Prof. Dr. Musfique Anwar",
        title: "Explainable Multimodal AI for Gallbladder Cancer Diagnosis",
        tags: [
          "Multimodal AI",
          "Medical Imaging",
          "CT & MRCP",
          "Explainable AI",
          "Clinical NLP",
        ],
        highlights: [
          "Developing an explainable multimodal AI framework integrating abdominal CT and MRCP images with corresponding radiology reports using deep learning, computer vision, and natural language processing.",
          "Manually collecting, curating, and organizing patient-level abdominal CT and MRCP imaging data paired with clinical radiology reports.",
          "Designing and evaluating machine learning and deep learning architectures with strong emphasis on model interpretability and clinically actionable predictions.",
          "Preparing two first-author manuscripts covering the multimodal detection framework and the curated imaging dataset.",
        ],
      },
      {
        role: "Graduate Research Assistant (M.Sc. Thesis)",
        institution:
          "Department of Genetic Engineering and Biotechnology, University of Dhaka",
        location: "Dhaka, Bangladesh",
        period: "Jan 2016 – May 2017",
        advisor: "Prof. Dr. Mohammed Nazmul Ahsan",
        title:
          "Ganoderma lucidum Extract Against Hexavalent Chromium-Mediated Toxicity in Mice",
        tags: [
          "Biomedical Research",
          "Toxicology",
          "Biostatistics",
          "Experimental Biology",
        ],
        highlights: [
          "Conducted a 12-week in vivo study (Swiss albino mice, four groups: Control, Cr, Cr+Extract, Extract only; n = 5 per group) evaluating ethanol extract of Ganoderma lucidum (300 mg/kg) against Cr(VI) exposure (K2CrO4, 1.0 mg/ml).",
          "Performed organ morphometry (liver, kidney, spleen), serum biochemical assays (ALT/AST/ALP), blood smear RBC hemolysis microscopy, and DPPH antioxidant radical scavenging assays.",
          "Key Findings: Cr(VI) suppressed weight gain and elevated serum AST (239.2 vs. 79.1 U/L in controls, p = 0.001). Extract supplementation partially rescued body weight (p = 0.011), lowered AST to 177.9 U/L (p = 0.009), and demonstrated antioxidant activity (DPPH IC50 = 26 μg/ml).",
        ],
      },
      {
        role: "Undergraduate Research Project",
        institution:
          "Department of Genetic Engineering and Biotechnology, University of Dhaka",
        location: "Dhaka, Bangladesh",
        period: "Jan 2012 – Nov 2015",
        advisor: "Dr. Proyash Roy",
        title: "Prevalence of Colour Blindness in Young Bangladeshis",
        tags: ["Epidemiology", "Human Genetics", "Biostatistics"],
        highlights: [
          "Investigated the prevalence and demographic patterns of colour vision deficiency among young Bangladeshi participants.",
          "Published the study as first author in the Dhaka University Journal of Biological Sciences (Vol. 25, pp. 201–205, 2016).",
        ],
      },
    ],

    education: [
      {
        institution: "Jahangirnagar University (JU)",
        location: "Dhaka, Bangladesh",
        degree: "Master of Science in Computer Science and Engineering",
        period: "Sep 2025 – Nov 2026",
        cgpa: "4.00 / 4.00",
        thesis:
          "An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images and Clinical Text",
        advisor: "Prof. Dr. Musfique Anwar",
        coursework:
          "Machine Learning, Deep Learning, Digital Image Processing, Artificial Intelligence and Expert Systems, Computational Intelligence",
        prerequisites:
          "Data Structures and Algorithms, Software Engineering and Database Systems, Computer Architecture and Operating Systems, Programming Languages",
      },
      {
        institution: "University of Dhaka (DU)",
        location: "Dhaka, Bangladesh",
        degree: "Master of Science in Genetic Engineering and Biotechnology",
        period: "Feb 2016 – Aug 2017",
        cgpa: "3.52 / 4.00",
        thesis:
          "Ganoderma lucidum Extract: A Potential Agent for Amelioration of Chromium-Mediated Toxicity in Mice",
        advisor: "Prof. Dr. Mohammed Nazmul Ahsan",
        coursework: "Computational and Systems Biology, Medical Biotechnology",
      },
      {
        institution: "University of Dhaka (DU)",
        location: "Dhaka, Bangladesh",
        degree:
          "Bachelor of Science (Honors) in Genetic Engineering and Biotechnology",
        period: "Jan 2012 – Nov 2015",
        cgpa: "3.51 / 4.00",
        thesis:
          "A Study on the Prevalence of Colour Blindness in Young Bangladeshis",
        advisor: "Dr. Proyash Roy",
        coursework:
          "Computing and Information Technology, Biostatistics and Epidemiology, Genomics, Proteomics, and Bioinformatics",
      },
    ],

    teaching: [
      {
        role: "Co-Founder & Chief Instructor of Mathematics",
        organization: "iNSPiRE Academic and Admission Care",
        location: "Dhaka, Bangladesh",
        period: "2015 – 2025",
        stats: [
          "5,000+ Lectures Delivered",
          "200–300 DU Admissions / yr",
          "100–200 JU Admissions / yr",
        ],
        sections: [
          {
            heading: "Teaching & Curriculum Design",
            points: [
              "Served as Chief Instructor of Mathematics, delivering over 5,000 lectures across six years in algebra, coordinate geometry, plane trigonometry, calculus, probability, statistics, statics, and dynamics.",
              "Designed examination questions, structured lecture sheets, and learning materials aligned with higher secondary curricula and competitive public university admission standards.",
            ],
          },
          {
            heading: "Academic & Admission Preparation Programs",
            points: [
              "Directed year-round higher secondary programs in Physics, Chemistry, Mathematics, Higher Mathematics, Biology, and ICT at the Farmgate, Dhaka branch (8–10 batches of 30–40 students each).",
              "Organized intensive 4–5 month university admission counseling and preparation programs; approximately 200–300 students secure admission to the University of Dhaka and 100–200 to Jahangirnagar University each year.",
            ],
          },
          {
            heading: "Leadership & Instructor Training",
            points: [
              "Co-founded the institution in 2015 and scaled it into a multi-branch academic organization across two districts in Bangladesh.",
              "Managed main branch operations (2 managers, 5 staff, 12 course instructors) and led formal pedagogy training for newly recruited instructors.",
            ],
          },
        ],
      },
    ],

    outreach: [
      {
        role: "Public Lecturer",
        organization: "Eshosikhi.com",
        period: "Jan 2015 – Jul 2016",
        description:
          "Delivered accessible science lectures for students and the general public. The inaugural lecture was featured in media and received over 100,000 views within two days.",
      },
      {
        role: "Academic Team Member",
        organization: "Bangladesh Mathematics Olympiad",
        period: "Jan 2017 – Dec 2018",
        description:
          "Contributed to the academic planning, problem curation, and organization of divisional-level Mathematics Olympiad competitions.",
      },
      {
        role: "Student Outreach Organizer",
        organization:
          "Genetic Engineering and Biotechnology Club, University of Dhaka",
        period: "Jan 2013 – Feb 2015",
        description:
          "Organized college-level Biology Olympiad competitions and led student scientific outreach initiatives.",
      },
    ],

    professionalExperience: [
      {
        role: "Co-Founder & Academic Instructor",
        organization: "iNSPiRE Academic and Admission Care",
        location: "Dhaka, Bangladesh",
        period: "2015 – 2025",
        summary:
          "Co-founded and scaled a multi-branch academic and university admission organization across two districts; served as Chief Instructor of Mathematics (5,000+ lectures) and managed a team of 19 instructors and staff.",
      },
      {
        role: "Officer",
        organization: "Sonali Bank PLC (State-Owned Commercial Bank)",
        location: "Bangladesh",
        period: "May 2021 – Jan 2022",
        summary:
          "Served as an officer in a state-owned commercial banking institution, gaining operational experience in a structured and regulated organizational environment.",
      },
    ],

    honors: [
      {
        title: "Champion, DNA Day Scientific Poster Presentation Competition",
        organization: "Faculty of Biological Sciences, University of Dhaka",
        date: "Mar 2016",
      },
      {
        title: "2nd Runner-up, Scientific Poster Presentation Competition",
        organization:
          "Bangladesh International Conference 2016 for Biomedical Students & Young Doctors",
        date: "Jun 2014",
      },
      {
        title:
          "1st Runner-up, Intra-University Environment Presentation Competition",
        organization:
          "Faculty of Earth and Environmental Sciences, University of Dhaka",
        date: "Jun 2014",
      },
      {
        title: "2nd Runner-up, Scientific Poster Presentation Competition",
        organization: "AIUB-MPH DQS-SSMC 1st Global Health Festival",
        date: "Jun 2014",
      },
    ],

    skills: [
      {
        category: "Programming Languages",
        items: ["Python", "C/C++", "JavaScript", "SQL", "R"],
      },
      {
        category: "AI & Machine Learning",
        items: [
          "Machine Learning",
          "Deep Learning",
          "Computer Vision",
          "Natural Language Processing (NLP)",
          "Explainable AI (XAI)",
          "Multimodal Learning",
        ],
      },
      {
        category: "Frameworks & Libraries",
        items: [
          "PyTorch",
          "TensorFlow",
          "Scikit-learn",
          "Hugging Face Transformers",
          "OpenCV",
        ],
      },
      {
        category: "Computational & Biomedical Research",
        items: [
          "Medical Image Analysis",
          "Biomedical Data Analysis",
          "Molecular Biology",
          "Genetics",
          "Genomics",
        ],
      },
      {
        category: "Languages",
        items: ["Bangla (Native)", "English (Fluent)"],
      },
    ],

    contact: {
      phdNoteTitle: "PhD Admissions & Research Inquiries",
      phdNoteBody:
        "I am currently applying for PhD positions in Computer Science, Medical AI, Biomedical Informatics, and Computational Biology. If you are a faculty member or researcher interested in my background or would like to discuss potential research collaborations, I would be delighted to hear from you.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      locationValue:
        "Department of CSE, Jahangirnagar University · Dhaka, Bangladesh",
      profilesHeading: "Academic Profiles",
    },

    footer: {
      copyright: "Md Shahidul Islam",
      note: "Built with React, Tailwind CSS & DaisyUI · Classic Minimal Academic Theme",
      lastUpdated: "Last updated: December 2026",
    },
  },

  /* ==========================================================================
   * BANGLA TRANSLATION (বাংলা সংস্করণ)
   * ========================================================================== */
  bn: {
    nav: {
      brandName: "মোঃ শাহিদুল ইসলাম তাশিন",
      links: [
        { to: "/", label: "পরিচিতি" },
        { to: "/research", label: "গবেষণা" },
        { to: "/publications", label: "প্রকাশনা" },
        { to: "/teaching", label: "শিক্ষাদান" },
        { to: "/cv", label: "জীবনবৃত্তান্ত" },
        { to: "/contact", label: "যোগাযোগ" },
      ],
      themeLight: "সাদা মোড",
      themeDark: "কালো মোড",
      langToggleLabel: "English",
    },

    hero: {
      name: "মোঃ শাহিদুল ইসলাম তাশিন",
      title: [
        "এম.এসসি., কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং — জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
        "এম.এস. (থিসিস), জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি — ঢাকা বিশ্ববিদ্যালয়",
        "বি.এস. (সম্মান), জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি — ঢাকা বিশ্ববিদ্যালয়",
      ],
      statusBadge:
        "সম্ভাব্য পিএইচডি আবেদনকারী · স্বাস্থ্যসেবায় এআই ও মেডিকেল ইমেজ অ্যানালাইসিস",
      bio: [
        "আমি জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ের কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগে স্নাতকোত্তর (এম.এসসি.) শিক্ষার্থী এবং গ্র্যাজুয়েট রিসার্চ অ্যাসিস্ট্যান্ট হিসেবে অধ্যয়নরত ও কর্মরত আছি (সিজিপিএ ৪.০০/৪.০০), যেখানে আমি অধ্যাপক ড. মুশফিক আনোয়ারের তত্ত্বাবধানে গবেষণা করছি। এর পূর্বে আমি ঢাকা বিশ্ববিদ্যালয়ের জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি বিভাগ থেকে বি.এসসি. (সম্মান) ও এম.এসসি. ডিগ্রি অর্জন করেছি।",
        "আমার গবেষণার মূল ক্ষেত্র হলো স্বাস্থ্যসেবার জন্য ব্যাখ্যাযোগ্য মাল্টিমোডাল কৃত্রিম বুদ্ধিমত্তা (Explainable Multimodal AI), মেডিকেল ইমেজ অ্যানালাইসিস এবং কম্পিউটেশনাল বায়োলজি। বর্তমানে আমি পিত্তথলির ক্যান্সার (Gallbladder Cancer) শনাক্তকরণের জন্য অ্যাবডোমিনাল সিটি (CT), এমআরসিপি (MRCP) ইমেজ ও ক্লিনিকাল রেডিওলজি রিপোর্ট সমন্বিত একটি ব্যাখ্যাযোগ্য মাল্টিমোডাল এআই ফ্রেমওয়ার্ক নিয়ে কাজ করছি। বর্তমানে আমি পিএইচডি প্রোগ্রামে ভর্তির জন্য আবেদন করছি।",
      ],
      location: "ঢাকা, বাংলাদেশ",
      downloadCv: "সিভি ডাউনলোড করুন",
      viewResearch: "গবেষণা দেখুন",
    },

    sections: {
      researchInterests: "গবেষণার আগ্রহ",
      news: "সাম্প্রতিক সংবাদ",
      selectedPublications: "নির্বাচিত প্রকাশনা ও পাণ্ডুলিপি",
      viewAllPublications: "সকল প্রকাশনা ও উপস্থাপনা দেখুন →",
      researchPageTitle: "গবেষণা",
      researchPageSubtitle:
        "মেশিন লার্নিং, মেডিকেল ইমেজিং এবং বায়োমেডিকেল বিজ্ঞানের সমন্বয়ে ক্লিনিকালি নির্ভরযোগ্য ও ব্যাখ্যাযোগ্য এআই সিস্টেম তৈরি।",
      currentResearchTitle: "বর্তমান ও পূর্ববর্তী গবেষণা প্রকল্প",
      skillsTitle: "কারিগরি ও গবেষণা দক্ষতা",
      publicationsPageTitle: "প্রকাশনা ও সম্মেলন উপস্থাপনা",
      publicationsPageSubtitle:
        "পিয়ার-রিভিউড জার্নাল প্রবন্ধ, প্রস্তুতকৃত পাণ্ডুলিপি এবং বৈজ্ঞানিক সম্মেলনে উপস্থাপনা।",
      journalPublications: "জার্নাল প্রকাশনা",
      manuscriptsInPrep: "প্রস্তুতকৃত পাণ্ডুলিপি",
      conferencePresentations: "সম্মেলন ও পোস্টার উপস্থাপনা",
      teachingPageTitle: "শিক্ষাদান ও বিজ্ঞান প্রচারণা",
      teachingPageSubtitle:
        "এক দশকের পাঠদান, পাঠ্যক্রম প্রণয়ন, শিক্ষার্থী পরামর্শদান এবং জনসাধারণের জন্য বিজ্ঞান প্রচারণা।",
      teachingExperience: "একাডেমিক শিক্ষাদান ও প্রাতিষ্ঠানিক নেতৃত্ব",
      outreachTitle: "জনবক্তৃতা ও অলিম্পিয়াড কার্যক্রম",
      cvPageTitle: "জীবনবৃত্তান্ত (CV)",
      cvPageSubtitle:
        "শিক্ষাগত যোগ্যতা, গবেষণা অভিজ্ঞতা, পেশাগত অভিজ্ঞতা, সম্মাননা এবং কারিগরি দক্ষতা।",
      printCv: "প্রিন্ট করুন",
      downloadPdf: "পিডিএফ ডাউনলোড",
      educationTitle: "শিক্ষাগত যোগ্যতা",
      researchExpTitle: "গবেষণা অভিজ্ঞতা",
      professionalExpTitle: "পেশাগত অভিজ্ঞতা",
      honorsTitle: "সম্মাননা ও পুরস্কার",
      contactPageTitle: "যোগাযোগ",
      contactPageSubtitle:
        "পিএইচডি সুযোগ, স্বাস্থ্যসেবায় এআই ও মেডিকেল ইমেজিং গবেষণা সহযোগিতা এবং একাডেমিক আলোচনার জন্য যোগাযোগ করুন।",
      copyEmail: "ইমেইল কপি করুন",
      copied: "কপি হয়েছে",
      copyBibtex: "BibTeX",
      bibtexCopied: "BibTeX কপি হয়েছে",
      pdfLabel: "পিডিএফ",
      codeLabel: "কোড",
      preprintLabel: "প্রিপ্রিন্ট",
      advisorLabel: "তত্ত্বাবধায়ক",
      thesisLabel: "থিসিস",
      courseworkLabel: "প্রাসঙ্গিক কোর্সসমূহ",
      prerequisitesLabel: "কম্পিউটার সায়েন্স ভিত্তিমূলক কোর্স",
      statusInPrep: "প্রস্তুতি পর্যায়ে",
      statusPublished: "প্রকাশিত",
      allFilter: "সকল",
    },

    researchInterests: [
      "স্বাস্থ্যসেবায় এআই (AI for Healthcare)",
      "মেডিকেল ইমেজ অ্যানালাইসিস",
      "ব্যাখ্যাযোগ্য এআই (Explainable AI)",
      "মাল্টিমোডাল লার্নিং",
      "কম্পিউটেশনাল বায়োলজি",
      "কম্পিউটার ভিশন",
      "ডিপ লার্নিং",
      "ক্লিনিকাল এনএলপি",
    ],

    news: [
      {
        date: "ডিসেম্বর ২০২৬",
        text: "কম্পিউটার সায়েন্স, বায়োমেডিকেল ইনফরমেটিক্স এবং স্বাস্থ্যসেবায় এআই বিষয়ে পিএইচডি প্রোগ্রামের জন্য সক্রিয়ভাবে আবেদন করছি।",
      },
      {
        date: "জানু–ফেব্রু ২০২৭",
        text: "পিত্তথলির ক্যান্সার শনাক্তকরণে ব্যাখ্যাযোগ্য মাল্টিমোডাল এআই এবং কিউরেটেড সিটি/এমআরসিপি ডেটাসেট নিয়ে দুটি প্রথম-লেখক পাণ্ডুলিপি জমা দেওয়ার লক্ষ্যমাত্রা।",
      },
      {
        date: "সেপ্টেম্বর ২০২৫",
        text: "অধ্যাপক ড. মুশফিক আনোয়ারের তত্ত্বাবধানে জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ে সিএসই বিভাগে এম.এসসি. এবং গ্র্যাজুয়েট রিসার্চ অ্যাসিস্ট্যান্ট হিসেবে যোগদান (বর্তমান সিজিপিএ: ৪.০০/৪.০০)।",
      },
      {
        date: "২০১৫–২০২৫",
        text: "দুটি জেলায় iNSPiRE Academic and Admission Care সহ-প্রতিষ্ঠা ও পরিচালনা, ৫,০০০+ গণিত লেকচার প্রদান এবং প্রতি বছর হাজার হাজার শিক্ষার্থীকে ঢাবি ও জাবিতে ভর্তির জন্য প্রস্তুতকরণ।",
      },
      {
        date: "মার্চ ২০১৬",
        text: "ঢাকা বিশ্ববিদ্যালয়ের জীববিজ্ঞান অনুষদের ডিএনএ ডে বৈজ্ঞানিক পোস্টার প্রতিযোগিতায় চ্যাম্পিয়ন অর্জন এবং ঢাকা বিশ্ববিদ্যালয় জার্নাল অব বায়োলজিক্যাল সায়েন্সেস-এ গবেষণা প্রবন্ধ প্রকাশ।",
      },
    ],

    publications: [
      {
        id: "gallbladder-xai-2027",
        category: "manuscript",
        selected: true,
        title:
          "An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images, and Clinical Text",
        authors: [
          "Islam, M.S.",
          "Ahammed, B.",
          "Chowdhury, E.A.",
          "Islam, M.E.",
          "Anwar, M.M.",
        ],
        highlightAuthor: "Islam, M.S.",
        venue: "প্রস্তুতকৃত পাণ্ডুলিপি (লক্ষ্য জমা: জানুয়ারি ২০২৭)",
        year: "২০২৭",
        status: "in_prep",
        summary:
          "পিত্তথলির ক্যান্সার শনাক্তকরণের জন্য অ্যাবডোমিনাল সিটি (CT), এমআরসিপি (MRCP) স্ক্যান এবং ক্লিনিকাল রেডিওলজি রিপোর্টকে একীভূত করে একটি ব্যাখ্যাযোগ্য মাল্টিমোডাল ডিপ লার্নিং ফ্রেমওয়ার্ক।",
        pdfUrl: "",
        codeUrl: "https://github.com/shahidul-tashin",
        bibtex: `@unpublished{islam2027gallbladder_xai,
  author = {Islam, Md Shahidul and Ahammed, B. and Chowdhury, E. A. and Islam, M. E. and Anwar, M. M.},
  title  = {An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images, and Clinical Text},
  note   = {Manuscript in preparation, target submission January 2027},
  year   = {2027}
}`,
      },
      {
        id: "gallbladder-dataset-2027",
        category: "manuscript",
        selected: true,
        title:
          "A Curated Abdominal CT and MRCP Imaging Dataset for Gallbladder Cancer Detection: Collection, Annotation, and Characterization",
        authors: [
          "Islam, M.S.",
          "Ahammed, B.",
          "Chowdhury, E.A.",
          "Islam, M.E.",
          "Anwar, M.M.",
        ],
        highlightAuthor: "Islam, M.S.",
        venue: "প্রস্তুতকৃত পাণ্ডুলিপি (লক্ষ্য জমা: ফেব্রুয়ারি ২০২৭)",
        year: "২০২৭",
        status: "in_prep",
        summary:
          "পিত্তথলির ক্যান্সার শনাক্তকরণের জন্য রোগী-স্তরের অ্যাবডোমিনাল সিটি, এমআরসিপি ইমেজ এবং সংশ্লিষ্ট রেডিওলজি রিপোর্ট সংবলিত একটি সংগৃহীত ও টীকাযুক্ত মেডিকেল ইমেজিং ডেটাসেট।",
        pdfUrl: "",
        codeUrl: "https://github.com/shahidul-tashin",
        bibtex: `@unpublished{islam2027gallbladder_dataset,
  author = {Islam, Md Shahidul and Ahammed, B. and Chowdhury, E. A. and Islam, M. E. and Anwar, M. M.},
  title  = {A Curated Abdominal CT and MRCP Imaging Dataset for Gallbladder Cancer Detection: Collection, Annotation, and Characterization},
  note   = {Manuscript in preparation, target submission February 2027},
  year   = {2027}
}`,
      },
      {
        id: "colour-blindness-2016",
        category: "journal",
        selected: true,
        title: "Prevalence of Colour Blindness in Young Bangladeshis",
        authors: ["Md Shahidul Islam", "Roy, P.", "Shehreen, S."],
        highlightAuthor: "Md Shahidul Islam",
        venue:
          "Dhaka University Journal of Biological Sciences, খণ্ড ২৫, পৃ. ২০১–২০৫",
        year: "২০১৬",
        status: "published",
        summary:
          "বাংলাদেশের তরুণ জনগোষ্ঠীর মধ্যে বর্ণান্ধতার প্রাদুর্ভাব ও বণ্টন বিশ্লেষণমূলক জেনেটিক ও এপিডেমিওলজিক্যাল গবেষণা।",
        pdfUrl: "#",
        codeUrl: "",
        bibtex: `@article{islam2016prevalence,
  author  = {Islam, Md Shahidul and Roy, Proyash and Shehreen, S.},
  title   = {Prevalence of Colour Blindness in Young Bangladeshis},
  journal = {Dhaka University Journal of Biological Sciences},
  volume  = {25},
  pages   = {201--205},
  year    = {2016}
}`,
      },
    ],

    presentations: [
      {
        title:
          "Go Green | Get Algae: Prospects of microalgal biofuel and bioremediation using indigenous strains under Bangladesh climatic conditions",
        event: "ডিএনএ ডে বৈজ্ঞানিক পোস্টার উপস্থাপনা প্রতিযোগিতা",
        location: "ঢাকা বিশ্ববিদ্যালয়, বাংলাদেশ",
        date: "মার্চ ২০১৬",
        award: "চ্যাম্পিয়ন",
      },
      {
        title: "Food Cultivation Management in Coastal Areas with Saline Soils",
        event:
          "ঢাকা বিশ্ববিদ্যালয় আন্তঃবিশ্ববিদ্যালয় পরিবেশ উপস্থাপনা প্রতিযোগিতা",
        location: "ঢাকা, বাংলাদেশ",
        date: "জুন ২০১৪",
        award: "১ম রানার-আপ",
      },
      {
        title: "New Hope For Life | In vitro Organogenesis",
        event: "AIUB-MPH DQS-SSMC ১ম গ্লোবাল হেলথ ফেস্টিভ্যাল",
        location: "ঢাকা, বাংলাদেশ",
        date: "জুন ২০১৪",
        award: "২য় রানার-আপ",
      },
    ],

    researchProjects: [
      {
        role: "গ্র্যাজুয়েট রিসার্চ অ্যাসিস্ট্যান্ট (এম.এসসি. থিসিস)",
        institution:
          "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং বিভাগ, জাহাঙ্গীরনগর বিশ্ববিদ্যালয়",
        location: "ঢাকা, বাংলাদেশ",
        period: "সেপ্টেম্বর ২০২৫ – বর্তমান",
        advisor: "অধ্যাপক ড. মুশফিক আনোয়ার",
        title:
          "পিত্তথলির ক্যান্সার নির্ণয়ে ব্যাখ্যাযোগ্য মাল্টিমোডাল কৃত্রিম বুদ্ধিমত্তা",
        tags: [
          "মাল্টিমোডাল এআই",
          "মেডিকেল ইমেজিং",
          "CT ও MRCP",
          "ব্যাখ্যাযোগ্য এআই",
          "ক্লিনিকাল এনএলপি",
        ],
        highlights: [
          "ডিপ লার্নিং, কম্পিউটার ভিশন এবং ন্যাচারাল ল্যাঙ্গুয়েজ প্রসেসিং ব্যবহার করে অ্যাবডোমিনাল সিটি, এমআরসিপি ইমেজ এবং রেডিওলজি রিপোর্ট সমন্বিত একটি ব্যাখ্যাযোগ্য মাল্টিমোডাল এআই ফ্রেমওয়ার্ক তৈরি করছি।",
          "রোগী-স্তরের অ্যাবডোমিনাল সিটি ও এমআরসিপি ইমেজ এবং সংশ্লিষ্ট ক্লিনিকাল রেডিওলজি রিপোর্ট সংগ্রহ, যাচাই ও সুবিন্যস্তকরণ।",
          "মডেলের ব্যাখ্যাযোগ্যতা এবং ক্লিনিকালি প্রাসঙ্গিক পূর্বাভাসের ওপর গুরুত্ব দিয়ে মেশিন লার্নিং ও ডিপ লার্নিং মডেলের উন্নয়ন ও মূল্যায়ন।",
          "মাল্টিমোডাল ক্যান্সার শনাক্তকরণ এবং কিউরেটেড মেডিকেল ইমেজিং ডেটাসেট বিষয়ে দুটি গবেষণা পাণ্ডুলিপি প্রণয়ন।",
        ],
      },
      {
        role: "গ্র্যাজুয়েট রিসার্চ অ্যাসিস্ট্যান্ট (এম.এসসি. থিসিস)",
        institution:
          "জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি বিভাগ, ঢাকা বিশ্ববিদ্যালয়",
        location: "ঢাকা, বাংলাদেশ",
        period: "জানুয়ারি ২০১৬ – মে ২০১৭",
        advisor: "অধ্যাপক ড. মোহাম্মদ নাজমুল আহসান",
        title:
          "হেক্সাভ্যালেন্ট ক্রোমিয়াম-সৃষ্ট বিষক্রিয়ার বিরুদ্ধে Ganoderma lucidum নির্যাসের সুরক্ষামূলক প্রভাব",
        tags: [
          "বায়োমেডিকেল গবেষণা",
          "টক্সিকোলজি",
          "বায়োস্ট্যাটিসটিক্স",
          "এক্সপেরিমেন্টাল বায়োলজি",
        ],
        highlights: [
          "সুইস অ্যালবিনো ইঁদুরের চারটি গ্রুপে (Control, Cr, Cr+Extract, Extract only; প্রতি গ্রুপে n = 5) ১২ সপ্তাহব্যাপী গবেষণায় Cr(VI) (K2CrO4, 1.0 mg/ml) এর বিপরীতে Ganoderma lucidum নির্যাসের (300 mg/kg) প্রভাব বিশ্লেষণ।",
          "যকৃত, বৃক্ক ও প্লীহার ওজন পরিমাপ, সেরাম ALT/AST/ALP বায়োকেমিক্যাল পরীক্ষা, RBC হিমোলাইসিস মাইক্রোস্কোপি এবং DPPH অ্যান্টিঅক্সিডেন্ট পরীক্ষা সম্পাদন।",
          "মূল ফলাফল: Cr(VI) ওজন বৃদ্ধি ব্যাহত করে ও AST বৃদ্ধি করে (239.2 বনাম 79.1 U/L, p = 0.001)। নির্যাস প্রয়োগে ওজন আংশিকভাবে পুনরুদ্ধার হয় (p = 0.011), AST কমে 177.9 U/L হয় (p = 0.009) এবং উল্লেখযোগ্য অ্যান্টিঅক্সিডেন্ট কার্যকারিতা দেখা যায় (DPPH IC50 = 26 μg/ml)।",
        ],
      },
      {
        role: "স্নাতক গবেষণা প্রকল্প",
        institution:
          "জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি বিভাগ, ঢাকা বিশ্ববিদ্যালয়",
        location: "ঢাকা, বাংলাদেশ",
        period: "জানুয়ারি ২০১২ – নভেম্বর ২০১৫",
        advisor: "ড. প্রয়াস রায়",
        title: "বাংলাদেশের তরুণদের মধ্যে বর্ণান্ধতার প্রাদুর্ভাব বিষয়ক গবেষণা",
        tags: ["এপিডেমিওলজি", "হিউম্যান জেনেটিক্স", "বায়োস্ট্যাটিসটিক্স"],
        highlights: [
          "বাংলাদেশের তরুণদের মধ্যে বর্ণান্ধতার হার ও জনমিতিক বৈশিষ্ট্য নিয়ে গবেষণা পরিচালনা।",
          "ঢাকা বিশ্ববিদ্যালয় জার্নাল অব বায়োলজিক্যাল সায়েন্সেস (খণ্ড ২৫, পৃ. ২০১–২০৫, ২০১৬)-এ প্রথম লেখক হিসেবে প্রকাশিত।",
        ],
      },
    ],

    education: [
      {
        institution: "জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (জাবি)",
        location: "ঢাকা, বাংলাদেশ",
        degree:
          "মাস্টার অব সায়েন্স (এম.এসসি.), কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
        period: "সেপ্টেম্বর ২০২৫ – নভেম্বর ২০২৬",
        cgpa: "৪.০০ / ৪.০০",
        thesis:
          "An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT, MRCP Images and Clinical Text",
        advisor: "অধ্যাপক ড. মুশফিক আনোয়ার",
        coursework:
          "মেশিন লার্নিং, ডিপ লার্নিং, ডিজিটাল ইমেজ প্রসেসিং, আর্টিফিশিয়াল ইন্টেলিজেন্স অ্যান্ড এক্সপার্ট সিস্টেমস, কম্পিউটেশনাল ইন্টেলিজেন্স",
        prerequisites:
          "ডেটা স্ট্রাকচার ও অ্যালগরিদম, সফটওয়্যার ইঞ্জিনিয়ারিং ও ডেটাবেস সিস্টেম, কম্পিউটার আর্কিটেকচার ও অপারেটিং সিস্টেম, প্রোগ্রামিং ল্যাঙ্গুয়েজ",
      },
      {
        institution: "ঢাকা বিশ্ববিদ্যালয় (ঢাবি)",
        location: "ঢাকা, বাংলাদেশ",
        degree:
          "মাস্টার অব সায়েন্স (এম.এসসি.), জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি",
        period: "ফেব্রুয়ারি ২০১৬ – আগস্ট ২০১৭",
        cgpa: "৩.৫২ / ৪.০০",
        thesis:
          "Ganoderma lucidum Extract: A Potential Agent for Amelioration of Chromium-Mediated Toxicity in Mice",
        advisor: "অধ্যাপক ড. মোহাম্মদ নাজমুল আহসান",
        coursework:
          "কম্পিউটেশনাল অ্যান্ড সিস্টেমস বায়োলজি, মেডিকেল বায়োটেকনোলজি",
      },
      {
        institution: "ঢাকা বিশ্ববিদ্যালয় (ঢাবি)",
        location: "ঢাকা, বাংলাদেশ",
        degree:
          "ব্যাচেলর অব সায়েন্স (সম্মান), জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি",
        period: "জানুয়ারি ২০১২ – নভেম্বর ২০১৫",
        cgpa: "৩.৫১ / ৪.০০",
        thesis:
          "A Study on the Prevalence of Colour Blindness in Young Bangladeshis",
        advisor: "ড. প্রয়াস রায়",
        coursework:
          "কম্পিউটিং ও তথ্যপ্রযুক্তি, বায়োস্ট্যাটিসটিক্স ও এপিডেমিওলজি, জিনোমিক্স, প্রোটিওমিক্স এবং বায়োইনফরমেটিক্স",
      },
    ],

    teaching: [
      {
        role: "সহ-প্রতিষ্ঠাতা ও প্রধান গণিত প্রশিক্ষক",
        organization: "iNSPiRE Academic and Admission Care",
        location: "ঢাকা, বাংলাদেশ",
        period: "২০১৫ – ২০২৫",
        stats: [
          "৫,০০০+ লেকচার প্রদান",
          "প্রতি বছর ২০০–৩০০ ঢাবি ভর্তি",
          "প্রতি বছর ১০০–২০০ জাবি ভর্তি",
        ],
        sections: [
          {
            heading: "পাঠদান ও পাঠ্যক্রম প্রণয়ন",
            points: [
              "প্রধান গণিত প্রশিক্ষক হিসেবে ছয় বছরে বীজগণিত, স্থানাঙ্ক জ্যামিতি, ত্রিকোণমিতি, ক্যালকুলাস, সম্ভাব্যতা, পরিসংখ্যান, স্থিতিবিদ্যা এবং গতিবিদ্যার ওপর ৫,০০০-এর বেশি লেকচার প্রদান।",
              "উচ্চমাধ্যমিক পাঠ্যক্রম ও পাবলিক বিশ্ববিদ্যালয় ভর্তি পরীক্ষার মানদণ্ড অনুযায়ী প্রশ্নপত্র, লেকচার শিট ও পাঠসহায়ক উপকরণ প্রণয়ন।",
            ],
          },
          {
            heading: "একাডেমিক ও বিশ্ববিদ্যালয় ভর্তি প্রস্তুতি কার্যক্রম",
            points: [
              "ঢাকার ফার্মগেট শাখায় পদার্থবিজ্ঞান, রসায়ন, গণিত, উচ্চতর গণিত, জীববিজ্ঞান ও আইসিটি বিষয়ে বছরব্যাপী একাডেমিক প্রোগ্রাম পরিচালনা (প্রতি বছর ৮–১০টি ব্যাচ, প্রতি ব্যাচে ৩০–৪০ শিক্ষার্থী)।",
              "উচ্চমাধ্যমিক পরীক্ষার পর ৪–৫ মাসব্যাপী ভর্তি পরামর্শ ও প্রস্তুতি প্রোগ্রাম পরিচালনা, যেখান থেকে প্রতি বছর প্রায় ২০০–৩০০ শিক্ষার্থী ঢাকা বিশ্ববিদ্যালয়ে এবং ১০০–২০০ শিক্ষার্থী জাহাঙ্গীরনগর বিশ্ববিদ্যালয়ে ভর্তির সুযোগ পায়।",
            ],
          },
          {
            heading: "নেতৃত্ব ও প্রশিক্ষক উন্নয়ন",
            points: [
              "২০১৫ সালে সহ-প্রতিষ্ঠার পর প্রতিষ্ঠানটিকে বাংলাদেশের দুটি জেলায় একাধিক শাখাবিশিষ্ট একাডেমিক ও ভর্তি প্রস্তুতি প্রতিষ্ঠানে পরিণত করা।",
              "প্রধান শাখায় ২ জন ম্যানেজার, ৫ জন স্টাফ এবং ১২ জন প্রশিক্ষকের কার্যক্রম পরিচালনা ও নবনিযুক্ত শিক্ষকদের প্রশিক্ষণ প্রদান।",
            ],
          },
        ],
      },
    ],

    outreach: [
      {
        role: "পাবলিক লেকচারার",
        organization: "Eshosikhi.com",
        period: "জানুয়ারি ২০১৫ – জুলাই ২০১৬",
        description:
          "শিক্ষার্থী ও সাধারণ মানুষের জন্য সহজবোধ্য বিজ্ঞান লেকচার প্রদান। প্রথম লেকচারটি সংবাদমাধ্যমে প্রকাশিত হয় এবং দুই দিনের মধ্যে ১,০০,০০০-এর বেশি ভিউ অর্জন করে।",
      },
      {
        role: "একাডেমিক টিম সদস্য",
        organization: "বাংলাদেশ গণিত অলিম্পিয়াড",
        period: "জানুয়ারি ২০১৭ – ডিসেম্বর ২০১৮",
        description:
          "বিভাগীয় পর্যায়ের গণিত অলিম্পিয়াড প্রতিযোগিতার পরিকল্পনা ও আয়োজনে অবদান।",
      },
      {
        role: "স্টুডেন্ট আউটরিচ আয়োজক",
        organization:
          "জেনেটিক ইঞ্জিনিয়ারিং অ্যান্ড বায়োটেকনোলজি ক্লাব, ঢাকা বিশ্ববিদ্যালয়",
        period: "জানুয়ারি ২০১৩ – ফেব্রুয়ারি ২০১৫",
        description:
          "কলেজ পর্যায়ের জীববিজ্ঞান অলিম্পিয়াড আয়োজন এবং বিজ্ঞান প্রচারণা কার্যক্রমে অংশগ্রহণ।",
      },
    ],

    professionalExperience: [
      {
        role: "সহ-প্রতিষ্ঠাতা ও একাডেমিক প্রশিক্ষক",
        organization: "iNSPiRE Academic and Admission Care",
        location: "ঢাকা, বাংলাদেশ",
        period: "২০১৫ – ২০২৫",
        summary:
          "দুটি জেলায় একাধিক শাখাবিশিষ্ট একাডেমিক ও ভর্তি প্রস্তুতি প্রতিষ্ঠান সহ-প্রতিষ্ঠা ও পরিচালনা; প্রধান গণিত প্রশিক্ষক হিসেবে ৫,০০০+ লেকচার প্রদান এবং ১৯ জন শিক্ষক ও কর্মীর দল পরিচালনা।",
      },
      {
        role: "অফিসার",
        organization: "সোনালী ব্যাংক পিএলসি (রাষ্ট্রায়ত্ত বাণিজ্যিক ব্যাংক)",
        location: "বাংলাদেশ",
        period: "মে ২০২১ – জানুয়ারি ২০২২",
        summary:
          "রাষ্ট্রায়ত্ত বাণিজ্যিক ব্যাংকে অফিসার হিসেবে সুসংগঠিত ও নিয়ন্ত্রিত প্রাতিষ্ঠানিক পরিবেশে পেশাগত অভিজ্ঞতা অর্জন।",
      },
    ],

    honors: [
      {
        title: "চ্যাম্পিয়ন, ডিএনএ ডে বৈজ্ঞানিক পোস্টার উপস্থাপনা প্রতিযোগিতা",
        organization: "জীববিজ্ঞান অনুষদ, ঢাকা বিশ্ববিদ্যালয়",
        date: "মার্চ ২০১৬",
      },
      {
        title: "২য় রানার-আপ, বৈজ্ঞানিক পোস্টার উপস্থাপনা প্রতিযোগিতা",
        organization:
          "বাংলাদেশ আন্তর্জাতিক সম্মেলন ২০১৬ (বায়োমেডিকেল শিক্ষার্থী ও তরুণ চিকিৎসক)",
        date: "জুন ২০১৪",
      },
      {
        title: "১ম রানার-আপ, আন্তঃবিশ্ববিদ্যালয় পরিবেশ উপস্থাপনা প্রতিযোগিতা",
        organization:
          "আর্থ অ্যান্ড এনভায়রনমেন্টাল সায়েন্সেস অনুষদ, ঢাকা বিশ্ববিদ্যালয়",
        date: "জুন ২০১৪",
      },
      {
        title: "২য় রানার-আপ, বৈজ্ঞানিক পোস্টার উপস্থাপনা প্রতিযোগিতা",
        organization: "AIUB-MPH DQS-SSMC ১ম গ্লোবাল হেলথ ফেস্টিভ্যাল",
        date: "জুন ২০১৪",
      },
    ],

    skills: [
      {
        category: "প্রোগ্রামিং ভাষা",
        items: ["Python", "C/C++", "JavaScript", "SQL", "R"],
      },
      {
        category: "এআই ও মেশিন লার্নিং",
        items: [
          "Machine Learning",
          "Deep Learning",
          "Computer Vision",
          "Natural Language Processing (NLP)",
          "Explainable AI (XAI)",
          "Multimodal Learning",
        ],
      },
      {
        category: "ফ্রেমওয়ার্ক ও লাইব্রেরি",
        items: [
          "PyTorch",
          "TensorFlow",
          "Scikit-learn",
          "Hugging Face Transformers",
          "OpenCV",
        ],
      },
      {
        category: "কম্পিউটেশনাল ও বায়োমেডিকেল গবেষণা",
        items: [
          "Medical Image Analysis",
          "Biomedical Data Analysis",
          "Molecular Biology",
          "Genetics",
          "Genomics",
        ],
      },
      {
        category: "ভাষা দক্ষতা",
        items: ["বাংলা (মাতৃভাষা)", "ইংরেজি (সাবলীল)"],
      },
    ],

    contact: {
      phdNoteTitle: "পিএইচডি আবেদন ও গবেষণা যোগাযোগ",
      phdNoteBody:
        "আমি বর্তমানে কম্পিউটার সায়েন্স, মেডিকেল এআই, বায়োমেডিকেল ইনফরমেটিক্স এবং কম্পিউটেশনাল বায়োলজি বিষয়ে পিএইচডি প্রোগ্রামের জন্য আবেদন করছি। কোনো শিক্ষক বা গবেষক আমার গবেষণা সম্পর্কে জানতে বা যৌথ গবেষণায় আগ্রহী হলে যোগাযোগ করলে অত্যন্ত আনন্দিত হব।",
      emailLabel: "ইমেইল",
      phoneLabel: "ফোন",
      locationLabel: "অবস্থান",
      locationValue:
        "সিএসই বিভাগ, জাহাঙ্গীরনগর বিশ্ববিদ্যালয় · ঢাকা, বাংলাদেশ",
      profilesHeading: "একাডেমিক প্রোফাইলসমূহ",
    },

    footer: {
      copyright: "মোঃ শহিদুল ইসলাম",
      note: "React, Tailwind CSS ও DaisyUI দিয়ে নির্মিত · ক্লাসিক মিনিমাল একাডেমিক থিম",
      lastUpdated: "সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬",
    },
  },
};
