export type VerdictType = 'Strong Fit' | 'Moderate Fit' | 'Gaps Identified' | 'Not Recommended';

export type SkillCategory = 'Technical' | 'Frameworks & Libraries' | 'Cloud & DevOps' | 'Database' | 'Tools & Methods' | 'Soft Skills';

export type GapPriority = 'Critical' | 'Important' | 'Nice-to-have';

export interface SkillItem {
  name: string;
  category: SkillCategory | string;
  level?: 'Beginner' | 'Intermediate' | 'Expert';
  requiredInJd?: boolean;
  context?: string;
}

export interface MissingSkill {
  name: string;
  category: SkillCategory | string;
  priority: GapPriority;
  reason: string;
  suggestedAction?: string;
}

export interface StrengthItem {
  title: string;
  description: string;
  impact: 'High' | 'Medium';
}

export interface Recommendation {
  action: string;
  category: 'Certification' | 'Project' | 'Skill' | 'Resume Format';
  rationale: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface RoadmapStep {
  step: number;
  title: string;
  description: string;
  estimatedTime: string;
  targetSkills: string[];
  recommendedResources?: string[];
}

export interface ResumeEnhancement {
  originalOrSection: string;
  suggestedImprovement: string;
  rationale: string;
}

export interface AnalysisResult {
  matchPercentage: number;
  verdict: VerdictType;
  summary: string;
  resumeSkills: SkillItem[];
  jobSkills: SkillItem[];
  matchedSkills: SkillItem[];
  missingSkills: MissingSkill[];
  strengths: StrengthItem[];
  recommendations: Recommendation[];
  careerRoadmap: RoadmapStep[];
  resumeEnhancements: ResumeEnhancement[];
  extractedResumeText: string;
  jobDescription: string;
  jobTitle?: string;
  candidateName?: string;
  analyzedAt: string;
}

export interface PresetSample {
  id: string;
  title: string;
  role: string;
  resumeName: string;
  resumeText: string;
  jobTitle: string;
  jobDescription: string;
  tags: string[];
}

export interface AnalysisHistoryItem {
  id: string;
  timestamp: string;
  jobTitle: string;
  matchPercentage: number;
  verdict: VerdictType;
  result: AnalysisResult;
}
