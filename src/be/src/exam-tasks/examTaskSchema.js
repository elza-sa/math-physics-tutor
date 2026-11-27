const { z } = require('../validation');

const localized = z.union([
  z.string(),
  z.object({
    lv: z.string().optional(),
    en: z.string().optional(),
    cs: z.string().optional(),
  }),
]);

const formulaHintSchema = z.object({
  formulaId: z.string().nullable().optional(),
  unresolved: z.boolean().optional().default(false),
  title: localized.nullable().optional(),
  latex: z.string().nullable().optional(),
  section: localized.nullable().optional(),
  href: z.string().nullable().optional(),
  why: localized.optional(),
});

const criterionSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  explanation: z.string().min(1),
  points: z.number().nonnegative(),
  stepRef: z.number().int().optional().nullable(),
  alternatives: z.string().nullable().optional(),
});

const stepSchema = z.object({
  step: z.number().int().min(1),
  explanation: z.string().min(1),
  latex: z.string().optional().default(''),
  calculation: z.string().optional().default(''),
  result: z.string().nullable().optional(),
  criterionRef: z.string().optional().nullable(),
  points: z.number().nonnegative().optional().default(0),
});

const examTaskSchema = z.object({
  id: z.string().trim().min(1).max(120),
  status: z.enum(['draft', 'imported', 'needs_review', 'reviewed', 'published']).optional().default('draft'),
  isDemo: z.boolean().optional().default(false),
  source: z.object({
    organization: z.string().optional().default('VIAA'),
    year: z.number().int().min(2000).max(2100),
    pdfTitle: z.string().nullable().optional(),
    originalUrl: z.string().nullable().optional(),
    tasksPdfUrl: z.string().nullable().optional(),
    criteriaPdfUrl: z.string().nullable().optional(),
    page: z.number().int().nullable().optional(),
    rightsCheck: z.string().min(1),
  }),
  metadata: z.object({
    subject: z.enum(['math', 'physics']),
    grade: z.union([z.literal(9), z.literal(12), z.number().int()]),
    examLevel: z.string().min(1),
    topics: z.array(z.string()).default([]),
    difficulty: z.enum(['easy', 'medium', 'hard']),
    skola2030: z.string().optional().default(''),
  }),
  task: z.object({
    title: z.string().min(1),
    number: z.string().min(1),
    prompt: z.string().min(3),
    images: z.array(z.any()).optional().default([]),
    answerType: z.string().optional().default('numeric'),
    maxPoints: z.number().positive(),
    correctAnswer: z.string().min(1),
  }),
  criteria: z.array(criterionSchema).default([]),
  solution: z.array(stepSchema).default([]),
  formulaHints: z.array(formulaHintSchema).default([]),
  hints: z.any().optional().default({}),
});

const attemptSchema = z.object({
  submittedAnswer: z.string().optional().default(''),
  mode: z.enum(['exam', 'practice', 'review']).optional().default('practice'),
  hintsUsed: z.coerce.number().int().min(0).max(3).optional().default(0),
  durationSeconds: z.coerce.number().int().min(0).optional().default(0),
});

const statusSchema = z.object({
  status: z.enum(['draft', 'imported', 'needs_review', 'reviewed', 'published']),
});

const importSchema = z.object({
  tasks: z.array(examTaskSchema).min(1),
});

const listQuerySchema = z.object({
  subject: z.enum(['math', 'physics']).optional(),
  grade: z.coerce.number().int().optional(),
  year: z.coerce.number().int().optional(),
  examLevel: z.string().optional(),
  topic: z.string().optional(),
  difficulty: z.enum(['easy', 'medium', 'hard']).optional(),
  status: z.enum(['unsolved', 'started', 'solved']).optional(),
  q: z.string().optional(),
  mode: z.enum(['exam', 'practice', 'review']).optional(),
  includeDrafts: z.coerce.boolean().optional().default(false),
});

module.exports = {
  examTaskSchema,
  attemptSchema,
  statusSchema,
  importSchema,
  listQuerySchema,
};
