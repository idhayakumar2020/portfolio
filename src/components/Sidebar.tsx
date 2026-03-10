interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const skills = [
  { name: 'React.js', percent: 95 },
  { name: 'TypeScript', percent: 90 },
  { name: 'JavaScript', percent: 92 },
  { name: 'Redux Toolkit', percent: 85 },
  { name: 'Tailwind CSS', percent: 88 },
  { name: 'Node.js', percent: 70 },
];

const languages = [
  { name: 'Tamil', percent: 100 },
  { name: 'English', percent: 80 },
];

const extraSkills = [
  'Material UI, Shadcn UI',
  'React Hook Form, Zod',
  'REST & GraphQL APIs',
  'Git, GitHub, GitLab',
  'Docker, CI/CD Basics',
  'Vite, Webpack',
];

function LanguageCircle({ name, percent }: { name: string; percent: number }) {
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="lang-circle">
      <svg>
        <circle className="bg" cx="27.5" cy="27.5" r={radius} />
        <circle
          className="progress"
          cx="27.5"
          cy="27.5"
          r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="lang-label">
        <span className="percent">{percent}%</span>
        {name}
      </div>
    </div>
  );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside className={`sidebar${isOpen ? ' open' : ''}`} onClick={onClose}>
      <div className="sidebar-profile" onClick={(e) => e.stopPropagation()}>
        <div className="profile-img">IR</div>
        <h2>Idhayakumar R</h2>
        <p>Front End Developer</p>
      </div>

      <div className="sidebar-info">
        <div className="info-item">
          <span className="label">Location:</span>
          <span className="value">Thanjavur, TN</span>
        </div>
        <div className="info-item">
          <span className="label">Experience:</span>
          <span className="value">3+ Years</span>
        </div>
        <div className="info-item">
          <span className="label">Email:</span>
          <span className="value" style={{ fontSize: '0.68rem' }}>idhayaengg@gmail.com</span>
        </div>
      </div>

      <div className="languages">
        {languages.map((l) => (
          <LanguageCircle key={l.name} name={l.name} percent={l.percent} />
        ))}
      </div>

      <div className="skills-section">
        {skills.map((s) => (
          <div key={s.name} className="skill-bar">
            <div className="skill-header">
              <span>{s.name}</span>
              <span>{s.percent}%</span>
            </div>
            <div className="bar-bg">
              <div className="bar-fill" style={{ width: `${s.percent}%` }} />
            </div>
          </div>
        ))}
      </div>

      <ul className="extra-skills">
        {extraSkills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <a className="download-cv" href="/Idhayakumar-cv.pdf" download>
        DOWNLOAD CV ↓
      </a>

      <div className="social-links">
        <a href="https://github.com/idhayakumar2020" target="_blank" rel="noreferrer" title="GitHub">GH</a>
        <a href="mailto:idhayaengg@gmail.com" title="Email">✉</a>
        <a href="tel:+919003356362" title="Phone">☎</a>
      </div>
    </aside>
  );
}
