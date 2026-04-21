function Beceriler() {
  const skillGroups = [
    {
      title: 'Frontend',
      items: [
        'React.js',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'styled-components',
        'React Router',
      ],
    },
    {
      title: 'State / API / Testing',
      items: [
        'Zustand',
        'Axios',
        'REST API Entegrasyonu',
        'Responsive Testing',
        'Form Validation',
        'Error Handling',
      ],
    },
    {
      title: 'Ek Teknolojiler',
      items: [
        'Java',
        'Node.js',
        'Express.js',
        'Git & GitHub',
        'Web Scraping (Crawl4AI)',
        'C#',
        'Unity',
      ],
    },
  ]

  return (
    <section id="beceriler" className="section skills-section">
      <div className="section-content">
        <div className="skills-header">
          <h2>Beceriler</h2>
          <p>Teknik yetkinliklerimi ürün odağı, sürdürülebilir mimari ve kaliteli teslim anlayışıyla geliştiriyorum.</p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article key={group.title} className="skills-card" aria-label={`${group.title} becerileri`}>
              <h3>{group.title}</h3>
              <ul className="skills-list">
                {group.items.map((item) => (
                  <li key={item} className="skills-pill">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Beceriler
