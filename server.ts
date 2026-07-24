import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Enable JSON body parser with higher limit for base64 PDF payloads
app.use(express.json({ limit: '20mb' }));

// Helper to safely initialize GoogleGenAI client
function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not set. Please set it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'SkillGap AI - Resume Analyzer',
    serverTime: new Date().toISOString(),
    hasApiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Main AI Resume Analysis Endpoint
app.post('/api/analyze', async (req, res) => {
  try {
    const { resumeText, pdfBase64, jobDescription, jobTitle } = req.body;

    if (!jobDescription || (!resumeText && !pdfBase64)) {
      return res.status(400).json({
        error: 'Missing required parameters. Please provide a Job Description and either resume text or PDF base64.',
      });
    }

    const ai = getGenAIClient();

    // Prepare content parts
    const parts: any[] = [];

    if (pdfBase64) {
      parts.push({
        inlineData: {
          mimeType: 'application/pdf',
          data: pdfBase64,
        },
      });
    }

    const userPrompt = `
You are SkillGap AI, an elite ATS (Applicant Tracking System) specialist and Senior Tech Hiring Manager.
Analyze the candidate's resume against the target Job Description below with deep semantic skill mapping.

${jobTitle ? `Target Job Title: ${jobTitle}\n` : ''}
${resumeText ? `RESUME CONTENT:\n"""\n${resumeText}\n"""\n` : ''}
JOB DESCRIPTION:
"""
${jobDescription}
"""

Instructions for Analysis:
1. Compare skills semantically (e.g., recognize that "React.js", "React", and "React ecosystem" match).
2. Calculate an accurate compatibility score (0-100%) based on required hard skills, years/depth of experience, tools, and domain relevance.
3. Classify verdict as one of: "Strong Fit" (85-100%), "Moderate Fit" (70-84%), "Gaps Identified" (45-69%), or "Not Recommended" (<45%).
4. List all skills extracted from the resume and skills required in the Job Description.
5. Identify Matched Skills and explicit Missing Skill Gaps (categorized by priority: Critical, Important, or Nice-to-have, with explanation why employer needs it).
6. Provide candidate strengths and concrete ATS Resume Enhancements (bullet point rewrites).
7. Generate a 3-4 step actionable AI Career Coaching Roadmap with estimated completion times to close the gap.
`;

    parts.push({ text: userPrompt });

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: { parts },
      config: {
        systemInstruction:
          'You are a precise, objective, encouraging AI Career Strategist and ATS Specialist. Always return valid structured JSON.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchPercentage: {
              type: Type.INTEGER,
              description: 'Overall match compatibility percentage from 0 to 100.',
            },
            verdict: {
              type: Type.STRING,
              description: 'One of: Strong Fit, Moderate Fit, Gaps Identified, Not Recommended.',
            },
            summary: {
              type: Type.STRING,
              description: 'Executive summary (2-3 sentences) evaluating candidate alignment.',
            },
            resumeSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  level: { type: Type.STRING },
                  requiredInJd: { type: Type.BOOLEAN },
                  context: { type: Type.STRING },
                },
                required: ['name', 'category'],
              },
            },
            jobSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  requiredInJd: { type: Type.BOOLEAN },
                },
                required: ['name', 'category'],
              },
            },
            matchedSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  context: { type: Type.STRING },
                },
                required: ['name', 'category'],
              },
            },
            missingSkills: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING },
                  priority: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  suggestedAction: { type: Type.STRING },
                },
                required: ['name', 'category', 'priority', 'reason'],
              },
            },
            strengths: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  impact: { type: Type.STRING },
                },
                required: ['title', 'description'],
              },
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  action: { type: Type.STRING },
                  category: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                  priority: { type: Type.STRING },
                },
                required: ['action', 'category', 'rationale'],
              },
            },
            careerRoadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  step: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  estimatedTime: { type: Type.STRING },
                  targetSkills: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['step', 'title', 'description', 'estimatedTime'],
              },
            },
            resumeEnhancements: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  originalOrSection: { type: Type.STRING },
                  suggestedImprovement: { type: Type.STRING },
                  rationale: { type: Type.STRING },
                },
                required: ['originalOrSection', 'suggestedImprovement', 'rationale'],
              },
            },
            extractedResumeTextSummary: {
              type: Type.STRING,
              description: 'Short snippet or synthesized text of the resume.',
            },
          },
          required: [
            'matchPercentage',
            'verdict',
            'summary',
            'matchedSkills',
            'missingSkills',
            'strengths',
            'recommendations',
            'careerRoadmap',
            'resumeEnhancements',
          ],
        },
      },
    });

    const jsonText = response.text || '{}';
    const analysisData = JSON.parse(jsonText);

    return res.json({
      success: true,
      data: {
        ...analysisData,
        extractedResumeText: resumeText || analysisData.extractedResumeTextSummary || 'Extracted from PDF upload',
        jobDescription,
        jobTitle: jobTitle || 'Target Position',
        analyzedAt: new Date().toISOString(),
      },
    });
  } catch (error: any) {
    console.error('SkillGap AI Analysis Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze resume with SkillGap AI.',
      message: error?.message || 'An error occurred during Gemini AI processing.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SkillGap AI Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
