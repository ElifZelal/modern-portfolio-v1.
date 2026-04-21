function Projeler() {
  const getProjectStatusClass = (status: string) => {
    if (status === 'Devam Ediyor') return 'ongoing'
    if (status === 'Tamamlandı') return 'completed'
    return 'live'
  }

  const projects = [
    {
      title: 'FromAbroad Platform',
      description:
        'Yurt dışındaki kullanıcı ihtiyaçlarına odaklanan, modern frontend teknolojileriyle geliştirilmiş platform arayüzü. React, TypeScript, Zustand ve API entegrasyonlarıyla ölçeklenebilir bir kullanıcı deneyimi hedeflendi.',
      technologies: ['React.js', 'TypeScript', 'Zustand', 'Axios', 'styled-components'],
      status: 'Tamamlandı',
    },
    {
      title: 'Modern Portfolio v1',
      description:
        'Kişisel marka kimliğini ve teknik yetkinlikleri sade, profesyonel ve responsive bir yapıda sunmak için geliştirilen tek sayfalık portfolyo projesi.',
      technologies: ['React.js', 'TypeScript', 'Responsive Design'],
      status: 'Yayında',
    },
    {
      title: '15 Günde 15 GitHub Projesi',
      description:
        'GitHub profilini aktif hale getirmek, düzenli üretim alışkanlığı kazanmak ve yayınlanabilir mini projeler geliştirmek amacıyla başlatılan challenge serisi.',
      technologies: ['GitHub', 'React', 'TypeScript', 'Vite'],
      status: 'Devam Ediyor',
    },
  ]

  return (
    <section id="projeler" className="section projects-section">
      <div className="section-content">
        <div className="projects-header">
          <h2>Projeler</h2>
          <p>Üzerinde çalıştığım ve öne çıkan projelerden seçili örnekler.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card" aria-label={`${project.title} projesi`}>
              <div className="project-top">
                <h3>{project.title}</h3>
                <span className={`project-status ${getProjectStatusClass(project.status)}`}>
                  {project.status}
                </span>
              </div>

              <p className="project-description">{project.description}</p>

              <ul className="project-tech-list" aria-label={`${project.title} teknolojileri`}>
                {project.technologies.map((tech) => (
                  <li key={tech} className="project-tech-pill">
                    {tech}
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

export default Projeler
