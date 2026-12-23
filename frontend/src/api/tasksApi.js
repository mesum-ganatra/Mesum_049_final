// Every call to the backend goes through this file
const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

// Sends one request and returns the JSON, or throws an Error with a friendly message
async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}/api/tasks${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    // fetch only fails like this when the server cannot be reached
    throw new Error('Cannot reach the server. Check your connection and try again.');
  }

  const data = await response.json().catch(() => null);
  if (!response.ok || data === null) {
    throw new Error(data?.message || 'Something went wrong. Try again.');
  }
  return data;
}

export const getTasks = () => request('');
export const createTask = (task) => request('', { method: 'POST', body: JSON.stringify(task) });
export const updateTask = (id, changes) =>
  request(`/${id}`, { method: 'PATCH', body: JSON.stringify(changes) });
export const deleteTask = (id) => request(`/${id}`, { method: 'DELETE' });
