// Friendly message shown when an API call fails
export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-box" role="alert">
      <span>{message}</span>
      <button type="button" onClick={onRetry}>Try again</button>
    </div>
  );
}
