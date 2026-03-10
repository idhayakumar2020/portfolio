const contacts = [
  {
    icon: '☎',
    title: 'Phone',
    value: '+91 9003356362',
    href: 'tel:+919003356362',
  },
  {
    icon: '✉',
    title: 'Email',
    value: 'idhayaengg@gmail.com',
    href: 'mailto:idhayaengg@gmail.com',
  },
  {
    icon: '⌂',
    title: 'Location',
    value: 'Thanjavur, Tamil Nadu, India',
  },
  {
    icon: '⟨/⟩',
    title: 'GitHub',
    value: 'github.com/idhayakumar2020',
    href: 'https://github.com/idhayakumar2020',
  },
];

export default function Contact() {
  return (
    <section className="section" id="contact">
      <h2 className="section-title">
        Get In <span>Touch</span>
      </h2>
      <div className="contact-grid">
        {contacts.map((c) => (
          <div key={c.title} className="contact-item">
            <div className="contact-icon">{c.icon}</div>
            <div className="contact-details">
              <h4>{c.title}</h4>
              {c.href ? (
                <p><a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{c.value}</a></p>
              ) : (
                <p>{c.value}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
