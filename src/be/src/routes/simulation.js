const express = require('express');
const { computeKinematics } = require('../services/simulation');
const { parse, z } = require('../validation');

const router = express.Router();

const simulationSchema = z.object({
  velocity: z.coerce.number().min(1).max(200).default(20),
  angle: z.coerce.number().min(1).max(89).default(45),
  gravity: z.coerce.number().min(0.5).max(50).default(9.81),
});

// POST /simulation/simulate
router.post('/simulation/simulate', (req, res) => {
  const body = parse(simulationSchema, req.body);
  const result = computeKinematics(body);
  res.json(result);
});

module.exports = router;

