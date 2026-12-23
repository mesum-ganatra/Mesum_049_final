// Shows one task with its Done/Pending, Edit and Delete buttons

// "2026-12-23" -> "23 Dec 2026"
const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

// Warns about a pending task that is due today or already late
function dueWarning(task) {
  if (task.status === 'Done') return '';
  const today = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD, local time
  if (task.dueDate < today) return 'Overdue';
  return task.dueDate === today ? 'Due today' : '';
}

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const isDone = task.status === 'Done';
  const warning = dueWarning(task);

  return (
    <article className={`card ${task.priority.toLowerCase()} ${isDone ? 'done' : ''}`}>
      <div className="card-top">
        <div className="card-title">
          <h3>{task.title}</h3>
          <span className="badge">{task.priority}</span>
        </div>
        <span className={`status ${isDone ? 'is-done' : ''}`}>{task.status}</span>
      </div>
      <p>{task.description}</p>
      <div className="card-foot">
        <span className="due">
          Due {formatDate(task.dueDate)}
          {warning && <strong className="warning">{warning}</strong>}
        </span>
        <div className="actions">
          <button type="button" className="toggle" onClick={() => onToggle(task)}>
            {isDone ? 'Mark pending' : 'Mark done'}
          </button>
          <button type="button" onClick={() => onEdit(task)}>Edit</button>
          <button type="button" className="danger" onClick={() => onDelete(task)}>Delete</button>
        </div>
      </div>
    </article>
  );
}
