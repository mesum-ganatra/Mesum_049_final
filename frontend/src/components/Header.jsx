// Top bar with the app name and the number of pending tasks
export default function Header({ pendingCount }) {
  return (
    <header className="header">
      <div className="brand">
        <span className="logo" aria-hidden="true">✓</span>
        <div>
          <h1>StudyFlow</h1>
          <p>Plan your work, finish on time</p>
        </div>
      </div>
      <span className="pending-pill">
        <strong>{pendingCount}</strong> Pending tasks
      </span>
    </header>
  );
}
