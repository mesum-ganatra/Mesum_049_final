// One form for both adding and editing a task, with validation before sending
import { useState } from 'react';

const EMPTY = { title: '', description: '', priority: 'Medium', dueDate: '', status: 'Pending' };

// Returns one message for every invalid field (an empty object means all good)
function validate(values) {
  const errors = {};
  const title = values.title.trim();
  const description = values.description.trim();

  if (!title) errors.title = 'Title is required';
  else if (title.length > 100) errors.title = 'Title can be up to 100 characters';
  if (!description) errors.description = 'Description is required';
  else if (description.length > 500) errors.description = 'Description can be up to 500 characters';
  if (!values.dueDate) errors.dueDate = 'Choose a due date';

  return errors;
}

// task = the task being edited, or null when adding a new one
export default function TaskForm({ task, onSave, onCancel }) {
  const [values, setValues] = useState(task ?? EMPTY); // pre-filled when editing
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined }); // clear the message while typing
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return; // do not send invalid data

    const { title, description, priority, dueDate, status } = values;
    setSaving(true); // stops a double click from saving twice
    const saved = await onSave({ title, description, priority, dueDate, status });
    setSaving(false);
    if (saved && !task) setValues(EMPTY); // empty the form after adding
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h2>{task ? 'Edit task' : 'New task'}</h2>

      <label>
        <span>Title <span className="required">*</span></span>
        <input placeholder="e.g. Complete algorithms worksheet" name="title" value={values.title} onChange={handleChange} />
        {errors.title && <small>{errors.title}</small>}
      </label>

      <label>
        <span>Description <span className="required">*</span></span>
        <textarea placeholder="Add notes or submission details..." name="description" rows="3" value={values.description} onChange={handleChange} />
        {errors.description && <small>{errors.description}</small>}
      </label>

      {/* Priority and due date share one row */}
      <div className="row">
      <label>
        Priority
        <select name="priority" value={values.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
      </label>

      <label>
        <span>Due date <span className="required">*</span></span>
        <input type="date" name="dueDate" value={values.dueDate} onChange={handleChange} />
        {errors.dueDate && <small>{errors.dueDate}</small>}
      </label>
      </div>

      <label>
        Status
        <select name="status" value={values.status} onChange={handleChange}>
          <option>Pending</option>
          <option>Done</option>
        </select>
      </label>

      <button type="submit" className="primary" disabled={saving}>
        {saving ? 'Saving...' : task ? 'Save changes' : 'Add task'}
      </button>
      {task && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
