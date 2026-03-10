const stats = [
  { number: '3+', label: 'Years\nExperience' },
  { number: '5+', label: 'Completed\nProjects' },
  { number: '10+', label: 'Technologies\nUsed' },
  { number: '2+', label: 'Companies\nWorked' },
];

export default function Stats() {
  return (
    <div className="stats-section">
      {stats.map((s) => (
        <div key={s.label} className="stat-item">
          <span className="stat-number">{s.number}</span>
          <span className="stat-label">{s.label.split('\n').map((l, i) => (
            <span key={i}>{l}<br /></span>
          ))}</span>
        </div>
      ))}
    </div>
  );
}
