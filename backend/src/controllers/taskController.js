// The logic for each of the 5 endpoints
const supabase = require('../config/supabase');
const { validateTask } = require('../validators/taskValidator');

const TABLE = 'tasks';
const NOT_FOUND = { message: 'Task not found' };

// Database columns (snake_case) -> API fields (camelCase)
const toApi = (row) => ({
  id: row.id,
  title: row.title,
  description: row.description,
  priority: row.priority,
  dueDate: row.due_date,
  status: row.status,
  createdAt: row.created_at,
});

// An id must be a positive whole number that fits the database integer type
const isValidId = (id) => /^[1-9]\d*$/.test(id) && Number(id) <= 2147483647;

// GET /api/tasks -> 200
async function getTasks(req, res, next) {
  try {
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .order('created_at', { ascending: false }) // newest first
      .order('id', { ascending: false });
    if (error) throw error;
    res.status(200).json(data.map(toApi));
  } catch (err) {
    next(err); // the error handler answers with 500
  }
}

// GET /api/tasks/:id -> 200 or 404
async function getTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json(NOT_FOUND);

    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .eq('id', req.params.id)
      .maybeSingle(); // null when no row matches
    if (error) throw error;
    if (!data) return res.status(404).json(NOT_FOUND);
    res.status(200).json(toApi(data));
  } catch (err) {
    next(err);
  }
}

// POST /api/tasks -> 201 or 400
async function createTask(req, res, next) {
  try {
    const { data: task, error: invalid } = validateTask(req.body);
    if (invalid) return res.status(400).json({ message: invalid });

    const { data, error } = await supabase.from(TABLE).insert(task).select().single();
    if (error) throw error;
    res.status(201).json(toApi(data));
  } catch (err) {
    next(err);
  }
}

// PATCH /api/tasks/:id -> 200, 400 or 404
async function updateTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json(NOT_FOUND);

    const { data: changes, error: invalid } = validateTask(req.body, { partial: true });
    if (invalid) return res.status(400).json({ message: invalid });

    const { data, error } = await supabase
      .from(TABLE)
      .update(changes)
      .eq('id', req.params.id)
      .select()
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json(NOT_FOUND);
    res.status(200).json(toApi(data));
  } catch (err) {
    next(err);
  }
}

// DELETE /api/tasks/:id -> 200 or 404
async function deleteTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(404).json(NOT_FOUND);

    const { data, error } = await supabase
      .from(TABLE)
      .delete()
      .eq('id', req.params.id)
      .select() // returns the deleted row, so we know if it existed
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json(NOT_FOUND);
    res.status(200).json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
}

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
