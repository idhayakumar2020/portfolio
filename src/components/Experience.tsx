const experiences = [
  {
    role: 'Front End Developer',
    company: 'Inforios Software Technologies',
    date: 'Feb 2023 – Present',
    projects: [
      {
        name: 'Admin Dashboard for E-Commerce Platform',
        desc: 'Designed and developed admin dashboards with interactive charts and analytics for real-time business insights. Implemented product and category management modules with full CRUD operations. Integrated REST and GraphQL APIs with Redux Toolkit for efficient state management. Built skeleton loaders, responsive layouts, and performance-optimized components.',
        tech: ['React.js', 'TypeScript', 'Redux Toolkit', 'Material UI', 'FastAPI', 'GraphQL', 'Vite'],
      },
      {
        name: 'Order & Invoice Management System',
        desc: 'Built dynamic invoice forms with calculated fields, conditional logic, and real-time validation using React Hook Form and Zod. Implemented PDF invoice generation and download functionality. Integrated payment status APIs and built tracking dashboards to monitor transaction lifecycles.',
        tech: ['React.js', 'TypeScript', 'Material UI', 'React Hook Form', 'Zod', 'FastAPI'],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section className="section" id="experience">
      <h2 className="section-title">
        Work <span>Experience</span>
      </h2>
      <div className="timeline">
        {experiences.map((exp) =>
          exp.projects.map((proj) => (
            <div key={proj.name} className="timeline-item">
              <h3>{proj.name}</h3>
              <div className="company">{exp.company}</div>
              <div className="date">{exp.date}</div>
              <p>{proj.desc}</p>
              <div className="tech-tags">
                {proj.tech.map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
