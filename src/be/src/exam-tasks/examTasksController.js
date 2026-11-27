const { parse } = require('../validation');
const { examTaskSchema, attemptSchema, statusSchema, importSchema, listQuerySchema } = require('./examTaskSchema');
const service = require('./examTasksService');

async function list(req, res) {
  const query = parse(listQuerySchema, req.query);
  res.json(await service.listTasks(query, req.user));
}

async function years(req, res) {
  res.json(await service.getYears());
}

async function topics(req, res) {
  res.json(await service.getTopics());
}

async function progress(req, res) {
  res.json(await service.getProgress(req.user));
}

async function documents(req, res) {
  res.json(await service.documents());
}

async function getOne(req, res) {
  res.json(await service.getPublicTask(req.params.id, req.user));
}

async function hints(req, res) {
  res.json(await service.getHints(req.params.id, req.user));
}

async function solution(req, res) {
  res.json(await service.getSolution(req.params.id, req.user));
}

async function attempt(req, res) {
  const body = parse(attemptSchema, req.body);
  res.json(await service.submitAttempt(req.params.id, req.user, body));
}

async function create(req, res) {
  const task = parse(examTaskSchema, req.body);
  const saved = await service.saveTask(req.user, task);
  res.status(201).json(saved);
}

async function update(req, res) {
  const task = parse(examTaskSchema, { ...req.body, id: req.params.id });
  res.json(await service.saveTask(req.user, task));
}

async function setStatus(req, res) {
  const body = parse(statusSchema, req.body);
  res.json(await service.setStatus(req.user, req.params.id, body.status));
}

async function importTasks(req, res) {
  const body = parse(importSchema, req.body);
  res.status(201).json(await service.importTasks(req.user, body.tasks));
}

module.exports = {
  list,
  years,
  topics,
  progress,
  documents,
  getOne,
  hints,
  solution,
  attempt,
  create,
  update,
  setStatus,
  importTasks,
};
