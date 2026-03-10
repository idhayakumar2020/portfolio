const services = [
  {
    title: 'Web Development',
    desc: 'Building scalable, performance-optimized web applications using React.js, TypeScript, and modern frontend architectures with clean, maintainable code.',
  },
  {
    title: 'UI/UX Implementation',
    desc: 'Transforming designs into pixel-perfect, responsive interfaces using Material UI, Shadcn UI, and Tailwind CSS with seamless cross-device experiences.',
  },
  {
    title: 'State Management',
    desc: 'Implementing efficient state management solutions with Redux Toolkit, handling complex async data flows and API integrations for scalable applications.',
  },
  {
    title: 'API Integration',
    desc: 'Integrating REST and GraphQL APIs with robust error handling, loading states, and data transformation for seamless frontend-backend communication.',
  },
  {
    title: 'Form Solutions',
    desc: 'Building dynamic forms with calculated fields, conditional logic, and real-time validation using React Hook Form and Zod schema validation.',
  },
  {
    title: 'Performance Optimization',
    desc: 'Optimizing React applications with code splitting, lazy loading, memoization, and skeleton loaders for fast, smooth user experiences.',
  },
];

export default function Services() {
  return (
    <section className="section" id="services">
      <h2 className="section-title">
        My <span>Services</span>
      </h2>
      <div className="services-grid">
        {services.map((s) => (
          <div key={s.title} className="service-card">
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <span className="card-link">LEARN MORE →</span>
          </div>
        ))}
      </div>
    </section>
  );
}
