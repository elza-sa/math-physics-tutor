const express = require('express');
const { query } = require('../db');
const { requireAuth } = require('../middleware/auth');
const { ApiError } = require('../errors');
const { parse, z } = require('../validation');

const router = express.Router();

const FREE_AI_LIMIT = 15;
const PLAN_PRICES_EUR = {
  free: 0,
  pro: 5,
  plus: 12,
};

const checkoutSchema = z.object({
  plan: z.enum(['pro', 'plus']).optional().default('pro'),
  cardHolder: z.string().trim().min(2).max(255),
  cardNumber: z.string().transform((v) => v.replace(/\s+/g, '')).pipe(z.string().regex(/^\d{16}$/)),
  expiry: z.string().trim().regex(/^(0[1-9]|1[0-2])\/\d{2}$/),
  cvv: z.string().trim().regex(/^\d{3,4}$/),
});

const aiAskSchema = z.object({
  question: z.string().trim().min(1).max(2000),
  lang: z.enum(['lv', 'en', 'cs']).optional().default('lv'),
});

function resolvePlan(user) {
  if (!user) return 'free';
  if (user.role === 'teacher' || user.role === 'admin') return 'plus';
  if (user.plan !== 'pro' && user.plan !== 'plus') return 'free';
  if (user.subscription_expires_at && new Date(user.subscription_expires_at).getTime() <= Date.now()) {
    return 'free';
  }
  return user.plan;
}

function isProUser(user) {
  const plan = resolvePlan(user);
  return plan === 'pro' || plan === 'plus';
}

function isPlusUser(user) {
  return resolvePlan(user) === 'plus';
}

function generateAiReply(question, lang = 'lv') {
  const q = String(question || '').toLowerCase();
  if (/kvadr|quadrat|diskrim|vjet|vieta/.test(q)) {
    if (lang === 'lv') return 'Kvadrātvienādojumam ax² + bx + c = 0: D = b² − 4ac, x₁,₂ = (−b ± √D) / (2a). Pārbaudi ar Vjeta teorēmu!';
    if (lang === 'cs') return 'Pro ax² + bx + c = 0: D = b² − 4ac, x₁,₂ = (−b ± √D) / (2a).';
    return 'For ax² + bx + c = 0: D = b² − 4ac, x₁,₂ = (−b ± √D) / (2a).';
  }
  if (/ņūton|newton|spēk|sila|force|berz|friction/.test(q)) {
    if (lang === 'lv') return '2. Ņūtona likums: F_rez = m · a. Uzzīmē spēkus, atrodi rezultējošo spēku un izdali ar masu m.';
    if (lang === 'cs') return '2. Newtonův zákon: F_výsl = m · a.';
    return 'Newton’s 2nd law: F_net = m · a.';
  }
  if (lang === 'lv') {
    return `AI Skolotāja padoms (Skola 2030): Pieraksti dotos lielumus SI vienībās, izvēlies formulu no Formulu lapas un pārbaudi rezultātu. Jautājums: "${question}"`;
  }
  if (lang === 'cs') {
    return `Rada AI učitele (Skola 2030): Zapiš veličiny v SI, vyber vzorec a zkontroluj výsledek. Dotaz: "${question}"`;
  }
  return `AI Tutor guidance (Skola 2030): List known quantities in SI units, choose the formula, and verify symbolically. Question: "${question}"`;
}

// GET /billing/status
router.get('/billing/status', async (req, res) => {
  if (!req.user) {
    return res.json({
      plan: 'free',
      isPro: false,
      isPlus: false,
      aiQuestionsUsed: 0,
      aiQuestionsLimit: FREE_AI_LIMIT,
      aiQuestionsRemaining: FREE_AI_LIMIT,
      subscriptionExpiresAt: null,
      monthlyPriceEur: 0,
      payments: [],
    });
  }

  const plan = resolvePlan(req.user);
  const pro = plan === 'pro' || plan === 'plus';
  const plus = plan === 'plus';
  const used = req.user.ai_questions_used || 0;
  const { rows: payments } = await query(
    `SELECT payment_id AS id, plan, amount_eur::float AS "amountEur", currency,
            card_last4 AS "cardLast4", card_holder AS "cardHolder", status,
            paid_at AS "paidAt", valid_until AS "validUntil"
     FROM payments WHERE user_id = $1 ORDER BY paid_at DESC`,
    [req.user.user_id],
  );

  res.json({
    plan,
    isPro: pro,
    isPlus: plus,
    aiQuestionsUsed: used,
    aiQuestionsLimit: FREE_AI_LIMIT,
    aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - used),
    subscriptionExpiresAt: req.user.subscription_expires_at || null,
    monthlyPriceEur: PLAN_PRICES_EUR[plan] ?? 0,
    payments,
  });
});

// POST /billing/checkout (Simulated €5/mo Pro or €12/mo Plus checkout)
router.post('/billing/checkout', async (req, res) => {
  let body;
  try {
    body = parse(checkoutSchema, req.body);
  } catch {
    throw new ApiError(400, 'invalid_payment', 'Invalid card details');
  }

  const chosenPlan = body.plan || 'pro';
  const priceEur = PLAN_PRICES_EUR[chosenPlan] ?? 5;
  const paymentPlanCode = chosenPlan === 'plus' ? 'plus_monthly' : 'pro_monthly';
  const validUntil = new Date(Date.now() + 30 * 86400000).toISOString();
  const last4 = body.cardNumber.slice(-4);

  if (req.user) {
    await query(
      `UPDATE users SET plan = $1, subscription_expires_at = $2, updated_at = now() WHERE user_id = $3`,
      [chosenPlan, validUntil, req.user.user_id],
    );
    const { rows } = await query(
      `INSERT INTO payments (user_id, plan, amount_eur, currency, card_last4, card_holder, status, valid_until)
       VALUES ($1, $2, $3, 'EUR', $4, $5, 'paid', $6)
       RETURNING payment_id AS id, plan, amount_eur::float AS "amountEur", currency,
                 card_last4 AS "cardLast4", card_holder AS "cardHolder", status,
                 paid_at AS "paidAt", valid_until AS "validUntil"`,
      [req.user.user_id, paymentPlanCode, priceEur, last4, body.cardHolder, validUntil],
    );
    return res.json({
      payment: rows[0],
      subscription: {
        plan: chosenPlan,
        isPro: true,
        isPlus: chosenPlan === 'plus',
        aiQuestionsUsed: req.user.ai_questions_used || 0,
        aiQuestionsLimit: FREE_AI_LIMIT,
        aiQuestionsRemaining: null,
        subscriptionExpiresAt: validUntil,
        monthlyPriceEur: priceEur,
      },
    });
  }

  return res.json({
    payment: {
      id: 'TXN-' + Date.now().toString(36).toUpperCase(),
      plan: paymentPlanCode,
      amountEur: priceEur,
      currency: 'EUR',
      cardLast4: last4,
      cardHolder: body.cardHolder,
      status: 'paid',
      paidAt: new Date().toISOString(),
      validUntil,
    },
    subscription: {
      plan: chosenPlan,
      isPro: true,
      isPlus: chosenPlan === 'plus',
      aiQuestionsUsed: 0,
      aiQuestionsLimit: FREE_AI_LIMIT,
      aiQuestionsRemaining: null,
      subscriptionExpiresAt: validUntil,
      monthlyPriceEur: priceEur,
    },
  });
});

// POST /billing/cancel
router.post('/billing/cancel', requireAuth, async (req, res) => {
  if (req.user.role === 'student') {
    await query(
      `UPDATE users SET plan = 'free', subscription_expires_at = NULL, updated_at = now() WHERE user_id = $1`,
      [req.user.user_id],
    );
  }
  res.json({ ok: true });
});

// POST /ai/ask (15 free questions limit)
router.post('/ai/ask', async (req, res) => {
  const body = parse(aiAskSchema, req.body);

  if (req.user) {
    const pro = isProUser(req.user);
    const used = req.user.ai_questions_used || 0;
    if (!pro && used >= FREE_AI_LIMIT) {
      throw new ApiError(402, 'quota_exceeded', 'Free limit of 15 AI questions reached. Upgrade to Pro (€5.00/month).');
    }
    const { rows } = await query(
      `UPDATE users SET ai_questions_used = ai_questions_used + 1, updated_at = now()
       WHERE user_id = $1 RETURNING ai_questions_used`,
      [req.user.user_id],
    );
    const nextUsed = rows[0].ai_questions_used;
    return res.json({
      answer: generateAiReply(body.question, body.lang),
      isPro: pro,
      isPlus: isPlusUser(req.user),
      aiQuestionsUsed: nextUsed,
      aiQuestionsLimit: FREE_AI_LIMIT,
      aiQuestionsRemaining: pro ? null : Math.max(0, FREE_AI_LIMIT - nextUsed),
    });
  }

  return res.json({
    answer: generateAiReply(body.question, body.lang),
    isPro: false,
    isPlus: false,
    aiQuestionsUsed: 1,
    aiQuestionsLimit: FREE_AI_LIMIT,
    aiQuestionsRemaining: FREE_AI_LIMIT - 1,
  });
});

// GET /formulas
router.get('/formulas', (req, res) => {
  const plan = resolvePlan(req.user);
  res.json({
    plan,
    isPro: plan === 'pro' || plan === 'plus',
    isPlus: plan === 'plus',
    monthlyPriceEur: PLAN_PRICES_EUR[plan] ?? 0,
  });
});

module.exports = router;
