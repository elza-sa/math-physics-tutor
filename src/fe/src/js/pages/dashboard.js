import '../main.js';
import { api } from '../api.js';
import { FORMULAS } from '../formulas-data.js';
import { getLang, t } from '../i18n.js';
import { renderIcons } from '../icons.js';
import { locTopic, locExercise } from '../curriculum-i18n.js';
import { $, esc, formatDateTime, requireUser, showAlert, hideAlert, errorMessage } from '../utils.js';

let currentUser = null;
let cachedTopics = [];
let cachedExercises = [];
let cachedStudents = [];
let selectedTopicFilter = '';

const topicModal = $('topic-modal');
const exerciseModal = $('exercise-modal');
const assignModal = $('assign-modal');

async function initDashboard() {
  currentUser = await requireUser(['teacher', 'admin']);
  if (!currentUser) return;

  applyRoleVisibility();
  populateFormulaSelect();

  if (currentUser.role === 'admin') {
    await renderUsers();
  } else {
    await renderTopics();
    await renderExercises();
    await renderStudents();
    await renderAssignments();
  }
}

function applyRoleVisibility() {
  const isAdmin = currentUser.role === 'admin';
  const subtitle = $('dashboard-role-subtitle');
  if (subtitle) {
    subtitle.textContent = t(isAdmin ? 'dashboard.adminSubtitle' : 'dashboard.teacherSubtitle');
  }

  $('ai-controls').hidden = !isAdmin;
  $('users-management').hidden = !isAdmin;

  $('topics').hidden = isAdmin;
  $('exercises').hidden = isAdmin;
  $('assignments').hidden = isAdmin;
  $('students').hidden = isAdmin;
}

function populateFormulaSelect() {
  const select = $('exercise-formula-ref');
  if (!select) return;
  const lang = getLang();
  select.innerHTML = `<option value="">${esc(t('form.exercise.noFormula'))}</option>` +
    FORMULAS.map((f) => `<option value="${esc(f.id)}">${esc(f.title[lang] || f.title.lv || f.title.en)} (${esc(f.expression.slice(0, 32))})</option>`).join('');
}

async function renderUsers() {
  const users = await api.getUsers().catch(() => []);
  const body = $('users-body');
  if (!body) return;

  if (users.length === 0) {
    body.innerHTML = `<tr><td colspan="6" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = users.map((u) => `
    <tr data-user-row="${esc(u.id)}">
      <td><strong>${esc(u.username)}</strong></td>
      <td>${esc(u.email)}</td>
      <td>
        <select class="select" data-user-role="${esc(u.id)}" aria-label="Role">
          <option value="student" ${u.role === 'student' ? 'selected' : ''}>${esc(t('auth.roleStudent'))}</option>
          <option value="teacher" ${u.role === 'teacher' ? 'selected' : ''}>${esc(t('auth.roleTeacher'))}</option>
          <option value="admin" ${u.role === 'admin' ? 'selected' : ''}>Admin</option>
        </select>
      </td>
      <td>
        <select class="select" data-user-plan="${esc(u.id)}" aria-label="Plan">
          <option value="free" ${(u.plan || 'free') === 'free' ? 'selected' : ''}>Free</option>
          <option value="pro" ${u.plan === 'pro' ? 'selected' : ''}>Pro (€5/mo)</option>
          <option value="plus" ${u.plan === 'plus' ? 'selected' : ''}>Plus (€12/mo)</option>
        </select>
      </td>
      <td>${esc(u.aiQuestionsUsed ?? 0)}</td>
      <td>
        <button type="button" class="btn btn--sm" data-save-user="${esc(u.id)}">${esc(t('common.save'))}</button>
      </td>
    </tr>`).join('');
}

async function renderTopics() {
  cachedTopics = await api.getTopics().catch(() => []);
  const body = $('topics-body');
  if (!body) return;

  if (cachedTopics.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = cachedTopics.map((tItem) => {
    const loc = locTopic(tItem);
    return `
    <tr>
      <td><span class="badge ${tItem.subject === 'math' ? 'badge--primary' : 'badge--warning'}">${esc(tItem.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))}</span></td>
      <td><strong>${esc(loc.title)}</strong> <small class="text-muted">(${esc(loc.gradeLevel)})</small><br><small class="text-muted">${esc(loc.summary)}</small></td>
      <td><span class="badge">${esc(t(`diff.${tItem.difficulty}`))}</span></td>
      <td>${esc(tItem.lessonsCount)}</td>
      <td class="cluster">
        <button type="button" class="btn btn--sm btn--secondary" data-view-exercises="${esc(tItem.id)}">${esc(t('dashboard.viewExercises'))}</button>
        <button type="button" class="btn btn--sm" data-add-exercise-topic="${esc(tItem.id)}">${esc(t('dashboard.addToTopic'))}</button>
        <button type="button" class="btn btn--sm btn--danger" data-delete-topic="${esc(tItem.id)}"><span data-icon="trash"></span></button>
      </td>
    </tr>`;
  }).join('');

  renderIcons(body);

  const select = $('exercise-topic');
  if (select) {
    select.innerHTML = cachedTopics.map((top) => `<option value="${esc(top.id)}">${esc(locTopic(top).title)} (${esc(top.subject === 'math' ? t('practice.subjectMath') : t('practice.subjectPhysics'))})</option>`).join('');
  }

  const filterSelect = $('exercises-topic-filter');
  if (filterSelect) {
    filterSelect.innerHTML = `<option value="">${esc(t('dashboard.allTopics'))}</option>` +
      cachedTopics.map((top) => `<option value="${esc(top.id)}" ${selectedTopicFilter === top.id ? 'selected' : ''}>${esc(locTopic(top).title)}</option>`).join('');
  }
}

async function renderExercises() {
  cachedExercises = await api.getExercises().catch(() => []);
  const body = $('exercises-body');
  if (!body) return;

  const clearBtn = $('clear-topic-filter-btn');
  if (clearBtn) clearBtn.hidden = !selectedTopicFilter;

  const list = selectedTopicFilter
    ? cachedExercises.filter((ex) => ex.topicId === selectedTopicFilter)
    : cachedExercises;

  if (list.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = list.map((ex) => {
    const locEx = locExercise(ex);
    const topicTitle = locTopic({ id: ex.topicId, title: ex.topicId }).title;
    return `
    <tr>
      <td>${esc(topicTitle)}</td>
      <td><strong>${esc(locEx.prompt)}</strong><br><small class="text-muted">${esc(t('table.hint'))}: ${esc(locEx.hint || '–')}</small></td>
      <td><span class="badge">${esc(t(`diff.${ex.difficulty}`))}</span></td>
      <td><code>${esc(ex.correctAnswer)}</code></td>
      <td class="cluster">
        <button type="button" class="btn btn--sm btn--secondary" data-assign-exercise="${esc(ex.id)}">${esc(t('dashboard.assignBtn'))}</button>
        <button type="button" class="btn btn--sm btn--danger" data-delete-exercise="${esc(ex.id)}"><span data-icon="trash"></span></button>
      </td>
    </tr>`;
  }).join('');

  renderIcons(body);
}

async function renderStudents() {
  cachedStudents = await api.getStudentAnalytics().catch(() => []);
  const body = $('students-body');
  if (!body) return;

  const assignSelect = $('assign-student');
  if (assignSelect) {
    assignSelect.innerHTML = `<option value="">${esc(t('form.assign.allClass'))}</option>` +
      cachedStudents.map((s) => `<option value="${esc(s.id)}">${esc(s.username)} (${esc(s.email)})</option>`).join('');
  }

  if (cachedStudents.length === 0) {
    body.innerHTML = `<tr><td colspan="5" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = cachedStudents.map((s) => `
    <tr>
      <td><strong>${esc(s.username)}</strong></td>
      <td>${esc(s.email)}</td>
      <td>${esc(s.solvedCount)}</td>
      <td><span class="badge ${s.accuracy >= 70 ? 'badge--success' : 'badge--warning'}">${esc(s.accuracy)}%</span></td>
      <td>${esc(formatDateTime(s.lastActive))}</td>
    </tr>`).join('');
}

async function renderAssignments() {
  const items = await api.getAssignments().catch(() => []);
  const body = $('assignments-body');
  if (!body) return;

  if (items.length === 0) {
    body.innerHTML = `<tr><td colspan="6" class="empty">${esc(t('common.empty'))}</td></tr>`;
    return;
  }

  body.innerHTML = items.map((a) => {
    const topicTitle = locTopic({ id: a.topicId, title: a.topicTitle || a.topicId }).title;
    const prompt = locExercise({ id: a.exerciseId, prompt: a.prompt }).prompt;
    const target = a.studentName ? `${a.studentName} (${a.classGroup || ''})` : (a.classGroup || t('form.assign.allClass'));
    const done = a.status === 'completed';
    return `
    <tr>
      <td>${esc(topicTitle)}</td>
      <td>${esc(prompt)}</td>
      <td>${esc(target)}</td>
      <td>${esc(a.dueDate || '–')}</td>
      <td><span class="badge ${done ? 'badge--success' : 'badge--warning'}">${esc(t(done ? 'assign.statusCompleted' : 'assign.statusAssigned'))}</span></td>
      <td>
        <button type="button" class="btn btn--sm btn--danger" data-delete-assignment="${esc(a.id)}"><span data-icon="trash"></span></button>
      </td>
    </tr>`;
  }).join('');

  renderIcons(body);
}

// ADMIN: AI Engine Recalibrate
$('ai-recalc-btn')?.addEventListener('click', async () => {
  const msgEl = $('ai-status-msg');
  try {
    const res = await api.recalibrateAI();
    showAlert(msgEl, 'success', res.message || t('common.success'));
    setTimeout(() => hideAlert(msgEl), 4000);
  } catch (err) {
    showAlert(msgEl, 'danger', errorMessage(err));
  }
});

// ADMIN: Save User Role / Plan
$('users-body')?.addEventListener('click', async (event) => {
  const btn = event.target.closest('[data-save-user]');
  if (!btn) return;
  const userId = btn.dataset.saveUser;
  const row = btn.closest('tr');
  const role = row.querySelector(`[data-user-role="${userId}"]`).value;
  const plan = row.querySelector(`[data-user-plan="${userId}"]`).value;
  const msgEl = $('user-mgmt-msg');

  try {
    await api.updateUser(userId, { role, plan });
    showAlert(msgEl, 'success', t('dashboard.userSaved'));
    setTimeout(() => hideAlert(msgEl), 3000);
  } catch (err) {
    showAlert(msgEl, 'danger', errorMessage(err));
  }
});

// TEACHER: Modals & Filters
$('add-topic-btn')?.addEventListener('click', () => {
  $('topic-form').reset();
  hideAlert($('topic-error'));
  topicModal.open();
});

$('add-exercise-btn')?.addEventListener('click', () => {
  $('exercise-form').reset();
  if (selectedTopicFilter) $('exercise-topic').value = selectedTopicFilter;
  hideAlert($('exercise-error'));
  exerciseModal.open();
});

$('exercises-topic-filter')?.addEventListener('change', (e) => {
  selectedTopicFilter = e.target.value;
  renderExercises();
});

$('clear-topic-filter-btn')?.addEventListener('click', () => {
  selectedTopicFilter = '';
  if ($('exercises-topic-filter')) $('exercises-topic-filter').value = '';
  renderExercises();
});

$('topic-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorEl = $('topic-error');
  hideAlert(errorEl);

  const title = $('topic-title').value.trim();
  const subject = $('topic-subject').value;
  const difficulty = $('topic-difficulty').value;
  const summary = $('topic-summary').value.trim();

  try {
    const id = `${subject}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 20)}-${Date.now().toString().slice(-4)}`;
    await api.createTopic({ id, subjectId: subject === 'math' ? 1 : 2, title, subject, difficulty, summary, lessonsCount: 6 });
    topicModal.close();
    await renderTopics();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

$('exercise-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorEl = $('exercise-error');
  hideAlert(errorEl);

  const topicId = $('exercise-topic').value;
  const prompt = $('exercise-prompt').value.trim();
  const difficulty = $('exercise-difficulty').value;
  const category = $('exercise-category').value;
  const correctAnswer = $('exercise-answer').value.trim();
  const formulaRef = $('exercise-formula-ref').value || null;
  const hint = $('exercise-hint').value.trim();
  const explanation = $('exercise-explanation').value.trim();

  try {
    await api.createExercise({
      topicId,
      prompt,
      questionPrompt: prompt,
      difficulty,
      category,
      correctAnswer,
      formulaRef,
      hint,
      hintText: hint,
      explanation,
      explanationText: explanation,
    });
    exerciseModal.close();
    await renderExercises();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

$('assign-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const errorEl = $('assign-error');
  hideAlert(errorEl);

  const exerciseId = Number($('assign-exercise-id').value);
  const topicId = $('assign-topic-id').value;
  const studentId = $('assign-student').value ? Number($('assign-student').value) : null;
  const classGroup = $('assign-class-group').value.trim() || '9.A klase';
  const dueDate = $('assign-due-date').value || null;

  try {
    await api.createAssignment({ exerciseId, topicId, studentId, classGroup, dueDate });
    assignModal.close();
    await renderAssignments();
  } catch (err) {
    showAlert(errorEl, 'danger', errorMessage(err));
  }
});

// Table delegations
$('topics-body')?.addEventListener('click', async (event) => {
  const viewBtn = event.target.closest('[data-view-exercises]');
  if (viewBtn) {
    selectedTopicFilter = viewBtn.dataset.viewExercises;
    if ($('exercises-topic-filter')) $('exercises-topic-filter').value = selectedTopicFilter;
    await renderExercises();
    $('exercises').scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  const addExBtn = event.target.closest('[data-add-exercise-topic]');
  if (addExBtn) {
    $('exercise-form').reset();
    $('exercise-topic').value = addExBtn.dataset.addExerciseTopic;
    hideAlert($('exercise-error'));
    exerciseModal.open();
    return;
  }

  const delBtn = event.target.closest('[data-delete-topic]');
  if (delBtn && confirm('Delete this topic?')) {
    await api.deleteTopic(delBtn.dataset.deleteTopic).catch(alert);
    await renderTopics();
  }
});

$('exercises-body')?.addEventListener('click', async (event) => {
  const assignBtn = event.target.closest('[data-assign-exercise]');
  if (assignBtn) {
    const ex = cachedExercises.find((item) => String(item.id) === assignBtn.dataset.assignExercise);
    if (!ex) return;
    $('assign-form').reset();
    $('assign-exercise-id').value = ex.id;
    $('assign-topic-id').value = ex.topicId;
    $('assign-exercise-preview').textContent = locExercise(ex).prompt;
    $('assign-due-date').value = new Date(Date.now() + 7 * 86400000).toISOString().slice(0, 10);
    hideAlert($('assign-error'));
    assignModal.open();
    return;
  }

  const delBtn = event.target.closest('[data-delete-exercise]');
  if (delBtn && confirm('Delete this exercise?')) {
    await api.deleteExercise(delBtn.dataset.deleteExercise).catch(alert);
    await renderExercises();
  }
});

$('assignments-body')?.addEventListener('click', async (event) => {
  const delBtn = event.target.closest('[data-delete-assignment]');
  if (delBtn) {
    await api.deleteAssignment(delBtn.dataset.deleteAssignment).catch(alert);
    await renderAssignments();
  }
});

document.addEventListener('langchange', () => {
  if (!currentUser) return;
  applyRoleVisibility();
  populateFormulaSelect();
  if (currentUser.role === 'admin') {
    renderUsers();
  } else {
    renderTopics();
    renderExercises();
    renderStudents();
    renderAssignments();
  }
});

initDashboard();
