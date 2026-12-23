// The list of task cards, or a message when there are none
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, onEdit, onDelete }) {
  if (tasks.length === 0) return <p className="note">No tasks yet. Add your first task.</p>;

  return tasks.map((task) => (
    <TaskCard key={task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
  ));
}
