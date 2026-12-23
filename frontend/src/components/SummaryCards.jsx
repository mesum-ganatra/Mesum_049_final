// Three boxes: total, pending and done tasks
export default function SummaryCards({ total, pending }) {
  const cards = [
    { label: 'Total', value: total, note: 'All scheduled tasks', type: 'total' },
    { label: 'Pending', value: pending, note: 'Awaiting completion', type: 'pending' },
    { label: 'Done', value: total - pending, note: 'Completed on track', type: 'completed' },
  ];

  return (
    <section className="summary">
      {cards.map((card) => (
        <div key={card.label} className={`stat ${card.type}`}>
          <span>{card.label}</span>
          <strong>{card.value}</strong>
          <small>{card.note}</small>
        </div>
      ))}
    </section>
  );
}
