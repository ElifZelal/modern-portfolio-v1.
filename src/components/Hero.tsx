function Hero() {
  const technologyTags = [
    'React.js',
    'TypeScript',
    'Zustand',
    'Styled Components',
    'API Entegrasyonu',
  ]

  return (
    <section id="ana-sayfa" className="hero-section">
      <div className="section-content hero-content">
        <p className="hero-role">Yazılım Mühendisi</p>
        <h1 className="hero-title">Elif Zelal Müdüroğlu</h1>
        <p className="hero-description">
          Modern web teknolojileriyle kullanıcı odaklı, sade ve işlevsel arayüzler
          geliştiriyorum. React, TypeScript ve frontend mimarisi odağında; temiz kod,
          sürdürülebilir yapı ve güçlü kullanıcı deneyimi üretmeyi önceliklendiriyorum.
        </p>

        <div className="hero-cta-group">
          <a href="#projeler" className="hero-btn hero-btn-primary">
            Projelerimi İncele
          </a>
          <a href="#iletisim" className="hero-btn hero-btn-secondary">
            Benimle İletişime Geç
          </a>
        </div>

        <ul className="hero-tags" aria-label="Öne çıkan teknolojiler">
          {technologyTags.map((tag) => (
            <li key={tag} className="hero-tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Hero
