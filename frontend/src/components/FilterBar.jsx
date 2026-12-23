// Search by title and filter by status
const OPTIONS = ['All', 'Pending', 'Done'];

export default function FilterBar({ search, status, onSearch, onStatus }) {
  return (
    <div className="filter-bar">
      <input
        type="search"
        aria-label="Search tasks by title"
        placeholder="Search tasks by title..."
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <div className="tabs" role="group" aria-label="Filter by status">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={status === option ? 'active' : ''}
            aria-pressed={status === option}
            onClick={() => onStatus(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
