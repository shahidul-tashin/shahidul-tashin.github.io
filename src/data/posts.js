export const posts = [
  {
    slug: 'from-genetics-to-machine-learning',
    title: 'From wet-lab genetics to machine learning',
    date: '2026-05-10',
    excerpt: 'Why an M.Sc. in Genetic Engineering and Biotechnology turned out to be a reasonable starting point for a career pivot into AI.',
    body: `Seven years ago I finished a master's thesis in Genetic Engineering and
Biotechnology at the University of Dhaka. Today I'm most of the way through
a Professional Master's in Computer Science, building explainable AI models
for cancer diagnosis. On paper, that looks like a detour. In practice, it's
been more of a continuation than a restart.

Biology trains you to be suspicious of clean answers. A gene doesn't do one
thing; a phenotype is rarely explained by one variable; a p-value is a
starting point for scrutiny, not a conclusion. That same suspicion turns out
to be exactly the right instinct for machine learning, especially in
healthcare, where a model that's 95% accurate on a test set can still be
dangerously wrong on the patient in front of you.

What I had to build from scratch was the engineering side: data structures,
software engineering practice, the actual mathematics of neural networks
rather than the intuition for biological systems I already had. That's what
the coursework has been for — Programming Languages and Data Structures in
the first semester, Machine Learning and Deep Learning in the second, Digital
Image Processing and core AI now — each one filling in a piece I didn't have.

The connecting thread the whole way through has been medical imaging. It's
the place where my two backgrounds actually meet.`,
  },
  {
    slug: 'why-explainability-matters-in-medical-ai',
    title: 'Why explainability matters more than accuracy in medical AI',
    date: '2026-02-22',
    excerpt: 'A brief case for why a model radiologists can question is worth more than one that simply scores well on a benchmark.',
    body: `Working on a diagnostic model for gallbladder cancer has made one thing
clearer than any course ever did: in a clinical setting, "the model says so"
is not an acceptable answer.

A radiologist reviewing a CT scan brings years of training and the ability
to explain their reasoning to a colleague, a patient, or a review board. A
model that outputs a probability with no accompanying reasoning is, from
their perspective, not a second opinion — it's a black box they're being
asked to trust blindly. Understandably, that's a hard sell, and it should be.

This is why explainable AI methods like SHAP and LIME aren't a nice-to-have
add-on for this kind of project; they're close to the whole point. They let
the model point to the specific region of a scan, or the specific phrase in
a radiology report, that drove its prediction. That turns the model from an
oracle into something closer to a diligent second reader whose homework you
can actually check.

The harder lesson underneath this: optimizing purely for accuracy on a
held-out test set can quietly pull a project in the wrong direction for its
real audience. In medical AI, the audience isn't a leaderboard — it's a
clinician who needs to make a defensible decision. Designing for that from
the start changes which techniques are worth using, not just how you report
results at the end.`,
  },
  {
    slug: 'seven-years-in-a-classroom',
    title: 'What seven years of teaching taught me about explaining things',
    date: '2025-11-30',
    excerpt: 'Teaching college-level biology for seven years turned out to be unexpectedly good training for writing about machine learning.',
    body: `Before any of the current coursework or research, there were seven years
of college-level teaching. Genetics and biotechnology, mostly, to students
who ranged from immediately fascinated to actively resistant to the subject.

Teaching a resistant student is a specific skill: you can't lean on jargon,
because jargon is exactly what lost them in the first place. You have to
find the one concrete example, the one analogy, that makes an abstract
mechanism click. That skill turned out to transfer directly to explainable
AI, which is really the same problem aimed at a different audience — instead
of a student who finds genetics intimidating, it's a clinician who finds a
neural network's internals opaque.

If there's a single habit from teaching that shows up in my research work
now, it's this: I don't consider a model — or an explanation — finished
until I can walk someone with no background in the field through what it's
doing and why, in language that doesn't lean on the jargon as a crutch.`,
  },
]

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug)
}
