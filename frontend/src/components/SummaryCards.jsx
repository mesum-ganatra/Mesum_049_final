// Three boxes: total, pending and done tasks
export default function SummaryCards({ total, pending }) {
  const cards = [
    { label: 'Total', value: total, note: 'All scheduled tasks', type: 'total', icon: '☰' },
    { label: 'Pending', value: pending, note: 'Awaiting completion', type: 'pending', icon: '◷' },
    { label: 'Done', value: total - pending, note: 'Completed on track', type: 'completed', icon: '✓' },
  ];

  return (
    <section className="summary">
      {cards.map((card) => (
        <div key={card.label} className={`stat ${card.type}`}>
          <div>
            <span>{card.label}</span>
            <strong>{card.value}</strong>
            <small>{card.note}</small>
          </div>
          <i className="stat-icon" aria-hidden="true">{card.icon}</i>
        </div>
      ))}
    </section>
  );
}
