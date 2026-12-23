// Shows one task with its Edit and Delete buttons

// "2026-12-23" -> "23 Dec 2026"
const formatDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

export default function TaskCard({ task, onEdit, onDelete }) {
  return (
    <article className={`card ${task.priority.toLowerCase()} ${task.status === 'Done' ? 'done' : ''}`}>
      <div className="card-top">
        <h3>{task.title}</h3>
        <span className="badge">{task.priority}</span>
      </div>
      <p>{task.description}</p>
      <p className="meta">Due {formatDate(task.dueDate)} · {task.status}</p>
      <div className="actions">
        <button type="button" onClick={() => onEdit(task)}>Edit</button>
        <button type="button" className="danger" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
