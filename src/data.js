// ===== EDIT YOUR CONTENT HERE. Save, commit, push: the site rebuilds itself. =====
const base = import.meta.env.BASE_URL

export const profile = {
  name: 'Md. Shahidul Islam Tashin',
  initials: 'MT',
  role: 'Biotechnologist and computer scientist | AI for Healthcare',
  intro: [
    'I hold B.S. and M.S. degrees in Genetic Engineering and Biotechnology from the University of Dhaka and am completing a Professional Master’s in Computer Science at Jahangirnagar University.',
    'My thesis builds an explainable multimodal AI framework for gallbladder cancer detection, combining abdominal CT/MRCP images with clinical text. I also bring seven years of college-level teaching and mentoring.',
  ],
  photo: base + 'assets/images/profile.jpg', // put your photo at public/assets/images/profile.jpg
  cv: base + 'assets/cv/Md_Shahidul_Islam_Tashin_CV.pdf', // replace the PDF, keep the filename
  cvUpdated: 'November 2026',
  email: 'YOUR-EMAIL@example.com',
  address: 'Department of Computer Science and Engineering, Jahangirnagar University, Savar, Dhaka, Bangladesh',
  links: [
    { label: 'ResearchGate', url: 'https://www.researchgate.net/profile/Md-Islam-Tashin' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/msi-tashin/' },
    { label: 'GitHub', url: 'https://github.com/YOUR-GITHUB' },
    // { label: 'Google Scholar', url: '' }, { label: 'ORCID', url: '' },
  ],
}

export const supervisor = {
  name: 'Dr. Md. Musfique Anwar', title: 'Professor, Dept. of CSE, Jahangirnagar University',
  url: 'https://sites.google.com/juniv.edu/mdmusfiqueanwar/',
  lab: 'JU CIDL Lab', labUrl: 'https://sites.google.com/juniv.edu/mdmusfiqueanwar/ju-cidl-lab',
}

export const research = [
  {
    title: 'An Explainable Multimodal AI Framework for Gallbladder Cancer Detection',
    meta: 'Master’s thesis (submitted)',
    text: 'The framework detects gallbladder cancer from abdominal CT/MRCP images together with clinical text, and explains its predictions so clinicians can check them.',
    tags: ['Medical imaging', 'Deep learning', 'Explainable AI', 'Clinical NLP', 'Multimodal AI'],
  },
  {
    title: 'Earlier work in biotechnology',
    meta: 'University of Dhaka',
    text: 'Colour vision deficiency prevalence in young Bangladeshis; chromium-related disease in a mouse model with an algae-based intervention (M.S. thesis, 2017); leaf extracts of Syzygium cumini as a seed disinfectant.',
    tags: ['Genetics', 'Experimental biology'],
  },
]

export const publications = [
  { title: 'Prevalence of colour blindness in young Bangladeshis (2016)',
    detail: 'Md. Shahidul Islam, Proyash Roy, Saadlee Shehreen. Dhaka University Journal of Biological Sciences, 25(2): 201–205.',
    link: 'https://doi.org/10.3329/dujbs.v25i2.46342', linkLabel: 'DOI: 10.3329/dujbs.v25i2.46342', open: true },
  { title: 'Use of leaf extracts of Syzygium cumini as seed disinfectant',
    detail: 'DNA Day Celebration Conference.',
    link: 'https://doi.org/10.13140/RG.2.2.15070.02885', linkLabel: 'DOI: 10.13140/RG.2.2.15070.02885' },
  { title: 'Master’s thesis (2026), forthcoming',
    detail: 'An Explainable Multimodal Artificial Intelligence Framework for Gallbladder Cancer Detection Using Abdominal CT/MRCP Images and Clinical Text. Jahangirnagar University.' },
]

export const education = [
  { degree: 'Professional Master’s in Computer Science', place: 'Jahangirnagar University', when: '2025 to present', note: 'CGPA 4.00/4.00 so far' },
  { degree: 'M.S. (Thesis), Genetic Engineering and Biotechnology', place: 'University of Dhaka', when: '2017', note: 'CGPA 3.52/4.00' },
  { degree: 'B.S. (Honours), Genetic Engineering and Biotechnology', place: 'University of Dhaka', when: '2015', note: 'CGPA 2.96/4.00' },
  { degree: 'HSC (2010) and SSC (2008)', place: '', when: '', note: 'GPA 5.00/5.00 in both' },
]

export const courses = [
  { sem: 'Semester 1', list: 'Programming Languages, Data Structures and Algorithms, Data Communication, Software Engineering, Database Management' },
  { sem: 'Semester 2', list: 'Machine Learning, Deep Learning, Neuroinformatics, Computational Intelligence' },
  { sem: 'Semester 3 (ongoing)', list: 'Digital Image Processing, Introduction to Data Science, Computer Architecture, Artificial Intelligence' },
]

export const experience = [
  { role: 'Co-founder, instructor and academic mentor', place: 'iNSPiRE Academic and Admission Care, Dhaka', when: '2017 to present',
    text: 'Seven years of college-level teaching; question and material preparation, script evaluation, learning guidance.' },
]

export const awards = [
  'Champion, DNA Day Poster Presentation, University of Dhaka (2016)',
  '2nd Runner-up, Bangladesh International Conference for Biomedical Students and Young Doctors (2016)',
  '1st Runner-up, DU Intra-University Environment Presentation (2014)',
  '2nd Runner-up, Global Health Festival, AIUB-MPH DQS-SSMC (2014)',
]

// Newest first. Add a line at the top for each update.
export const news = [
  { date: '2026', text: 'Submitted my master’s thesis on explainable multimodal AI for gallbladder cancer detection.' },
  { date: '2026', text: 'Started semester 3 of the PMSCS: Digital Image Processing, Data Science, Computer Architecture and AI.' },
  { date: '2026', text: 'Completed semester 2 (Machine Learning, Deep Learning, Neuroinformatics, Computational Intelligence) with a 4.00 CGPA.' },
]
