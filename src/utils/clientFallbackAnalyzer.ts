import { AnalysisResult } from '../types';

export function runClientFallbackAnalysis(
  resumeText: string,
  jobDescription: string,
  jobTitle: string
): AnalysisResult {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  // Known skill dictionaries
  const knownSkills = [
    { name: 'React', cat: 'Frameworks & Libraries' },
    { name: 'TypeScript', cat: 'Technical' },
    { name: 'JavaScript', cat: 'Technical' },
    { name: 'Node.js', cat: 'Technical' },
    { name: 'Python', cat: 'Technical' },
    { name: 'FastAPI', cat: 'Frameworks & Libraries' },
    { name: 'Django', cat: 'Frameworks & Libraries' },
    { name: 'Docker', cat: 'Cloud & DevOps' },
    { name: 'Kubernetes', cat: 'Cloud & DevOps' },
    { name: 'AWS', cat: 'Cloud & DevOps' },
    { name: 'Terraform', cat: 'Cloud & DevOps' },
    { name: 'PostgreSQL', cat: 'Database' },
    { name: 'SQL', cat: 'Database' },
    { name: 'GraphQL', cat: 'Technical' },
    { name: 'REST API', cat: 'Technical' },
    { name: 'Tailwind CSS', cat: 'Frameworks & Libraries' },
    { name: 'CI/CD', cat: 'Cloud & DevOps' },
    { name: 'Jest', cat: 'Tools & Methods' },
    { name: 'Git', cat: 'Tools & Methods' },
    { name: 'Agile/Scrum', cat: 'Soft Skills' },
    { name: 'PyTorch', cat: 'Technical' },
    { name: 'LLMs', cat: 'Technical' },
    { name: 'Tableau', cat: 'Tools & Methods' },
    { name: 'Snowflake', cat: 'Database' },
  ];

  const jdRequiredSkills = knownSkills.filter((s) => jdLower.includes(s.name.toLowerCase()));
  const resumeSkillsFound = knownSkills.filter((s) => resumeLower.includes(s.name.toLowerCase()));

  const matched = jdRequiredSkills.filter((s) => resumeLower.includes(s.name.toLowerCase()));
  const missing = jdRequiredSkills.filter((s) => !resumeLower.includes(s.name.toLowerCase()));

  const totalRequired = Math.max(jdRequiredSkills.length, 1);
  const matchPercentage = Math.min(
    95,
    Math.max(30, Math.round((matched.length / totalRequired) * 100))
  );

  let verdict: any = 'Gaps Identified';
  if (matchPercentage >= 80) verdict = 'Strong Fit';
  else if (matchPercentage >= 65) verdict = 'Moderate Fit';
  else if (matchPercentage < 45) verdict = 'Not Recommended';

  return {
    matchPercentage,
    verdict,
    summary: `Candidate matches ${matched.length} of ${totalRequired} key competencies identified in the job description. Primary gaps focus on ${missing.map((m) => m.name).slice(0, 3).join(', ') || 'niche requirements'}.`,
    resumeSkills: resumeSkillsFound.map((s) => ({
      name: s.name,
      category: s.cat,
      level: 'Intermediate',
      requiredInJd: true,
    })),
    jobSkills: jdRequiredSkills.map((s) => ({
      name: s.name,
      category: s.cat,
      requiredInJd: true,
    })),
    matchedSkills: matched.map((s) => ({
      name: s.name,
      category: s.cat,
      context: `Found in candidate resume profile for ${s.name}`,
    })),
    missingSkills: missing.map((s, idx) => ({
      name: s.name,
      category: s.cat,
      priority: idx === 0 ? 'Critical' : 'Important',
      reason: `Required in job description for ${jobTitle || 'Role'}, but not explicitly highlighted in candidate resume.`,
      suggestedAction: `Complete a practical project or certification involving ${s.name}`,
    })),
    strengths: [
      {
        title: 'Strong Foundation in Core Stack',
        description: `Candidate demonstrates solid experience with ${matched.slice(0, 3).map((m) => m.name).join(', ') || 'core web development'}.`,
        impact: 'High',
      },
      {
        title: 'Relevant Project Experience',
        description: 'Resume highlights hands-on experience and measurable outcomes.',
        impact: 'Medium',
      },
    ],
    recommendations: [
      {
        action: `Build a mini-project incorporating ${missing[0]?.name || 'required cloud stack'}`,
        category: 'Project',
        rationale: 'Demonstrates practical application of missing requirement to recruiters.',
        priority: 'High',
      },
      {
        action: 'Quantify achievements with metrics (%, $, users saved)',
        category: 'Resume Format',
        rationale: 'ATS systems and hiring managers prioritize measurable impact.',
        priority: 'High',
      },
    ],
    careerRoadmap: [
      {
        step: 1,
        title: `Master ${missing[0]?.name || 'Primary Skill Gap'} Core Concepts`,
        description: `Study documentation, build hands-on tutorials, and add a dedicated section on resume for ${missing[0]?.name || 'missing stack'}.`,
        estimatedTime: '1 - 2 Weeks',
        targetSkills: missing.slice(0, 2).map((m) => m.name),
      },
      {
        step: 2,
        title: 'Optimize Resume for ATS Keyword Parsing',
        description: 'Incorporate exact phrasing from Job Description into Experience bullet points.',
        estimatedTime: '3 Days',
        targetSkills: ['ATS Keyword Alignment', 'Resume Metrics'],
      },
      {
        step: 3,
        title: 'Build Portfolio Proof-of-Concept Project',
        description: 'Deploy a live full-stack app demonstrating end-to-end integration and share GitHub link.',
        estimatedTime: '2 Weeks',
        targetSkills: ['Full Stack Integration', 'Deployment'],
      },
    ],
    resumeEnhancements: [
      {
        originalOrSection: 'Worked on web application development using React',
        suggestedImprovement: `Architected and optimized responsive React SPA serving 50k+ users, improving performance by 30% using modern state management and ${matched[0]?.name || 'TypeScript'}.`,
        rationale: 'Adds quantified metrics, leadership action verbs, and ATS keywords.',
      },
    ],
    extractedResumeText: resumeText,
    jobDescription,
    jobTitle,
    analyzedAt: new Date().toISOString(),
  };
}
