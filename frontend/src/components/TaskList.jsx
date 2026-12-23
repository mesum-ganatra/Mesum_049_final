// The list of task cards, or a message when there are none
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, emptyMessage, onToggle, onEdit, onDelete }) {
  if (tasks.length === 0) return <p className="note">{emptyMessage}</p>;

  return tasks.map((task) => (
    <TaskCard
      key={task.id}
      task={task}
      onToggle={onToggle}
      onEdit={onEdit}
      onDelete={onDelete}
    />
  ));
}
