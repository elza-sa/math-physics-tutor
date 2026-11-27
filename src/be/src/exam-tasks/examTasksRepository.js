const { query } = require('../db');

function rowToTask(row) {
  if (!row) return null;
  return row.payload;
}

async function listTaskRows({ includeDrafts }) {
  const sql = includeDrafts
    ? 'SELECT payload FROM exam_tasks ORDER BY source_year DESC, task_id'
    : "SELECT payload FROM exam_tasks WHERE status = 'published' ORDER BY source_year DESC, task_id";
  const { rows } = await query(sql);
  return rows.map(rowToTask);
}

async function getTask(id) {
  const { rows } = await query('SELECT payload FROM exam_tasks WHERE task_id = $1', [id]);
  return rowToTask(rows[0]);
}

async function upsertTask(task) {
  const payload = task;
  await query(
    `INSERT INTO exam_tasks (
        task_id, status, is_demo, organization, source_year, pdf_title, original_url,
        tasks_pdf_url, criteria_pdf_url, pdf_page, rights_check, subject, grade, exam_level,
        topics, difficulty, skola2030, title, task_number, prompt, answer_type, max_points,
        correct_answer, images, formula_hints, payload, updated_at
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21,$22,$23,$24,$25,$26, now()
      )
      ON CONFLICT (task_id) DO UPDATE SET
        status = EXCLUDED.status,
        is_demo = EXCLUDED.is_demo,
        organization = EXCLUDED.organization,
        source_year = EXCLUDED.source_year,
        pdf_title = EXCLUDED.pdf_title,
        original_url = EXCLUDED.original_url,
        tasks_pdf_url = EXCLUDED.tasks_pdf_url,
        criteria_pdf_url = EXCLUDED.criteria_pdf_url,
        pdf_page = EXCLUDED.pdf_page,
        rights_check = EXCLUDED.rights_check,
        subject = EXCLUDED.subject,
        grade = EXCLUDED.grade,
        exam_level = EXCLUDED.exam_level,
        topics = EXCLUDED.topics,
        difficulty = EXCLUDED.difficulty,
        skola2030 = EXCLUDED.skola2030,
        title = EXCLUDED.title,
        task_number = EXCLUDED.task_number,
        prompt = EXCLUDED.prompt,
        answer_type = EXCLUDED.answer_type,
        max_points = EXCLUDED.max_points,
        correct_answer = EXCLUDED.correct_answer,
        images = EXCLUDED.images,
        formula_hints = EXCLUDED.formula_hints,
        payload = EXCLUDED.payload,
        updated_at = now()`,
    [
      task.id,
      task.status,
      Boolean(task.isDemo),
      task.source.organization || 'VIAA',
      task.source.year,
      task.source.pdfTitle || null,
      task.source.originalUrl || null,
      task.source.tasksPdfUrl || null,
      task.source.criteriaPdfUrl || null,
      task.source.page ?? null,
      task.source.rightsCheck,
      task.metadata.subject,
      task.metadata.grade,
      task.metadata.examLevel,
      task.metadata.topics || [],
      task.metadata.difficulty,
      task.metadata.skola2030 || '',
      task.task.title,
      task.task.number,
      task.task.prompt,
      task.task.answerType || 'numeric',
      task.task.maxPoints,
      task.task.correctAnswer,
      JSON.stringify(task.task.images || []),
      JSON.stringify(task.formulaHints || []),
      payload,
    ],
  );

  await query('DELETE FROM exam_task_criteria WHERE task_id = $1', [task.id]);
  await query('DELETE FROM exam_task_steps WHERE task_id = $1', [task.id]);
  await query('DELETE FROM exam_task_hints WHERE task_id = $1', [task.id]);

  for (const c of task.criteria || []) {
    await query(
      `INSERT INTO exam_task_criteria (task_id, criterion_key, name, explanation, points, step_ref, alternatives)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [task.id, c.id, c.name, c.explanation, c.points, c.stepRef ?? null, c.alternatives ?? null],
    );
  }
  for (const s of task.solution || []) {
    await query(
      `INSERT INTO exam_task_steps (task_id, step_number, explanation, latex, calculation, result, criterion_ref, points)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [task.id, s.step, s.explanation, s.latex || '', s.calculation || '', s.result ?? null, s.criterionRef ?? null, s.points || 0],
    );
  }
  for (const [level, body] of Object.entries(task.hints || {})) {
    await query(
      `INSERT INTO exam_task_hints (task_id, level, payload) VALUES ($1,$2,$3::jsonb)`,
      [task.id, Number(level), JSON.stringify(body)],
    );
  }
  return getTask(task.id);
}

async function listAttempts(userId) {
  if (!userId) return [];
  const { rows } = await query(
    `SELECT attempt_id AS id, task_id AS "taskId", mode, submitted_answer AS "submittedAnswer",
            is_correct AS "isCorrect", score, max_points AS "maxPoints", hints_used AS "hintsUsed",
            duration_seconds AS "durationSeconds", submitted_at AS "submittedAt"
     FROM exam_task_attempts WHERE user_id = $1 ORDER BY submitted_at DESC`,
    [userId],
  );
  return rows;
}

async function insertAttempt(row) {
  const { rows } = await query(
    `INSERT INTO exam_task_attempts (
        task_id, user_id, mode, submitted_answer, is_correct, score, max_points, hints_used, duration_seconds
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING attempt_id AS id, task_id AS "taskId", mode, submitted_answer AS "submittedAnswer",
                is_correct AS "isCorrect", score, max_points AS "maxPoints", hints_used AS "hintsUsed",
                duration_seconds AS "durationSeconds", submitted_at AS "submittedAt"`,
    [
      row.taskId,
      row.userId,
      row.mode,
      row.submittedAnswer,
      row.isCorrect,
      row.score,
      row.maxPoints,
      row.hintsUsed,
      row.durationSeconds,
    ],
  );
  return rows[0];
}

async function listDocuments() {
  const { rows } = await query(
    `SELECT document_id AS id, subject, exam_year AS year, grade, exam_level AS "examLevel",
            filename, tasks_pdf_url AS "tasksPdfUrl", criteria_pdf_url AS "criteriaPdfUrl",
            source_index_url AS "sourceIndexUrl", import_status AS "importStatus", notes
     FROM exam_documents ORDER BY exam_year DESC NULLS LAST, document_id`,
  );
  return rows;
}

async function upsertDocument(doc) {
  await query(
    `INSERT INTO exam_documents (
        document_id, subject, exam_year, grade, exam_level, filename, tasks_pdf_url,
        criteria_pdf_url, source_index_url, import_status, notes
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
      ON CONFLICT (document_id) DO UPDATE SET
        subject = EXCLUDED.subject,
        exam_year = EXCLUDED.exam_year,
        grade = EXCLUDED.grade,
        exam_level = EXCLUDED.exam_level,
        filename = EXCLUDED.filename,
        tasks_pdf_url = EXCLUDED.tasks_pdf_url,
        criteria_pdf_url = EXCLUDED.criteria_pdf_url,
        source_index_url = EXCLUDED.source_index_url,
        import_status = EXCLUDED.import_status,
        notes = EXCLUDED.notes`,
    [
      doc.id,
      doc.subject,
      doc.year,
      doc.grade,
      doc.examLevel,
      doc.filename,
      doc.tasksPdfUrl,
      doc.criteriaPdfUrl,
      doc.sourceIndexUrl,
      doc.importStatus,
      doc.notes,
    ],
  );
}

module.exports = {
  listTaskRows,
  getTask,
  upsertTask,
  listAttempts,
  insertAttempt,
  listDocuments,
  upsertDocument,
};
