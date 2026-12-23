// Main component: holds the tasks and talks to the API
import { useEffect, useState } from 'react';
import * as api from './api/tasksApi.js';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import ErrorMessage from './components/ErrorMessage.jsx';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // task being edited, or null
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  async function loadTasks() {
    setLoading(true);
    setError('');
    try {
      setTasks(await api.getTasks());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Load once when the page opens
  useEffect(() => {
    loadTasks();
  }, []);

  // Adds a new task, or saves the one being edited. Returns true on success.
  async function handleSave(values) {
    setError('');
    try {
      if (editing) {
        const updated = await api.updateTask(editing.id, values);
        setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
        setEditing(null);
      } else {
        const created = await api.createTask(values);
        setTasks((list) => [created, ...list]); // newest first
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // One click switches a task between Done and Pending
  async function handleToggle(task) {
    setError('');
    try {
      const status = task.status === 'Done' ? 'Pending' : 'Done';
      const updated = await api.updateTask(task.id, { status });
      setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
      if (editing?.id === updated.id) setEditing(updated); // keep the form in step
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return; // confirmation prompt
    setError('');
    try {
      await api.deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
      if (editing?.id === task.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  // Counts use all tasks, so search and filter do not change them
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length;

  // Tasks that match both the search text and the chosen status
  const text = search.trim().toLowerCase();
  const visibleTasks = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(text) &&
      (statusFilter === 'All' || t.status === statusFilter),
  );

  return (
    <>
      <Header pendingCount={pendingCount} />
      <SummaryCards total={tasks.length} pending={pendingCount} />
      <main className="layout">
        {/* The key rebuilds the form, so it fills with the chosen task */}
        <TaskForm
          key={editing ? `${editing.id}-${editing.status}` : 'new'}
          task={editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
        <section className="list">
          <FilterBar
            search={search}
            status={statusFilter}
            onSearch={setSearch}
            onStatus={setStatusFilter}
          />
          {error && <ErrorMessage message={error} onRetry={loadTasks} />}
          {loading ? (
            <p className="note">Loading...</p>
          ) : (
            // hide "No tasks yet" when the list could not be loaded
            !(error && tasks.length === 0) && (
              <TaskList
                tasks={visibleTasks}
                emptyMessage={
                  tasks.length === 0
                    ? 'No tasks yet. Add your first task.'
                    : 'No tasks match your search or filter.'
                }
                onToggle={handleToggle}
                onEdit={setEditing}
                onDelete={handleDelete}
              />
            )
          )}
        </section>
      </main>
    </>
  );
}
