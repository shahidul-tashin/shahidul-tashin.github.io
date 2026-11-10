export const research = [
  {
    slug: 'gallbladder-cancer-xai',
    title: 'Explainable AI for Gallbladder Cancer Diagnosis',
    role: 'Lead researcher (ongoing)',
    year: '2026',
    status: 'In progress',
    summary: 'An interdisciplinary framework combining machine learning, deep learning, and explainable AI to support gallbladder cancer diagnosis from CT scans and radiology reports.',
    tags: ['Machine Learning', 'Deep Learning', 'XAI', 'NLP', 'Medical Imaging'],
    body: `This project sits at the intersection of clinical medicine and applied
machine learning: building a diagnostic support framework for gallbladder
cancer using CT scan images alongside their accompanying radiology reports.

The framework combines three layers. A deep learning pipeline handles image
classification on CT scans. A natural language processing component extracts
structured findings from free-text radiology reports so the model isn't
working from images alone. And an explainability layer, using techniques
such as SHAP and LIME, surfaces which regions of a scan and which reported
findings actually drove a given prediction, so a radiologist can audit the
model's reasoning rather than treat it as a black box.

That last layer is the part I care most about. In healthcare, an accurate
model that can't explain itself is much less useful than a slightly less
accurate one that clinicians can actually trust and verify against their own
judgment. Making that trade-off work in practice, rather than just in theory,
is the core problem this research is trying to solve.

This work builds directly on coursework from my current Professional
Master's in Computer Science at Jahangirnagar University — particularly
Machine Learning, Deep Learning, Neuroinformatics, and the Digital Image
Processing course I'm taking this semester.`,
  },
  {
    slug: 'colour-blindness-prevalence',
    title: 'Prevalence of Colour Blindness in Young Bangladeshis',
    role: 'Co-author',
    year: '2016',
    status: 'Published',
    summary: 'A study estimating the prevalence of red-green colour blindness among 18–28 year-olds in Dhaka, using the Ishihara colour vision test.',
    tags: ['Genetics', 'Public Health', 'Research'],
    body: `Published in the Dhaka University Journal of Biological Sciences, this study
grew out of my undergraduate work in the Department of Genetic Engineering
and Biotechnology at the University of Dhaka.

Colour blindness is an X-linked recessive trait, which is why it shows up far
more often in men than in women. We tested 302 students, faculty, and staff
from across the university's residential halls and departments, using the
standard Ishihara colour plate test to screen for red-green deficiency.

Of the 302 people tested, 21 — just under 7% — showed some degree of colour
blindness, with the condition concentrated almost entirely among the male
participants. That figure sits meaningfully higher than some earlier
Bangladeshi estimates, which is part of what made it worth publishing: it
suggested the prevalence in this population was less well characterized than
assumed.`,
    citation: {
      text: "Islam, M. S., Roy, P., & Shehreen, S. (2016). Prevalence of colour blindness in young Bangladeshis. Dhaka University Journal of Biological Sciences, 25(2), 201–205.",
      doi: 'https://doi.org/10.3329/dujbs.v25i2.46342',
    },
  },
]

export function getResearchBySlug(slug) {
  return research.find((r) => r.slug === slug)
}
