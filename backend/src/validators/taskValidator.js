// Server-side validation for creating and updating a task
const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Pending', 'Done'];

// True only for a real calendar date written as YYYY-MM-DD (rejects 2026-02-30)
function isValidDate(value) {
  if (typeof value !== 'string' || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

// True for a non-empty string that is not longer than max
function isValidText(value, max) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= max;
}

/**
 * Checks the request body.
 * partial = false (POST): every required field must be present.
 * partial = true (PATCH): only the fields that were sent are checked.
 * Returns { error } or { data } where data uses database column names.
 */
function validateTask(body, { partial = false } = {}) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object' };
  }

  const data = {};
  // A field is checked on create, or on update only when it was sent
  const shouldCheck = (field) => !partial || body[field] !== undefined;

  if (shouldCheck('title')) {
    if (!isValidText(body.title, 100)) return { error: 'Title is required (1-100 characters)' };
    data.title = body.title.trim();
  }

  if (shouldCheck('description')) {
    if (!isValidText(body.description, 500)) {
      return { error: 'Description is required (1-500 characters)' };
    }
    data.description = body.description.trim();
  }

  if (shouldCheck('priority')) {
    if (!PRIORITIES.includes(body.priority)) return { error: 'Priority must be Low, Medium or High' };
    data.priority = body.priority;
  }

  if (shouldCheck('dueDate')) {
    if (!isValidDate(body.dueDate)) return { error: 'Due date must be a valid date (YYYY-MM-DD)' };
    data.due_date = body.dueDate;
  }

  // Status is optional: the database uses "Pending" when it is not sent
  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) return { error: 'Status must be Pending or Done' };
    data.status = body.status;
  }

  if (Object.keys(data).length === 0) return { error: 'No valid fields to update' };

  return { data };
}

module.exports = { validateTask };
