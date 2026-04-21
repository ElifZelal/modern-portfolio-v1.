function Deneyim() {
  const experienceHighlights = [
    'React.js ve TypeScript kullanarak platformun frontend özelliklerinin geliştirilmesine katkı sağladım.',
    'Zustand ile global state yönetimi gerçekleştirdim ve styled-components ile responsive arayüzler oluşturdum.',
    'Axios ile API entegrasyonları yaptım, form doğrulama süreçlerini geliştirdim.',
    'Mobil ve masaüstü cihazlarda responsive test süreçlerinde görev aldım.',
    'Crawl4AI ile web scraping entegrasyonu, hata ayıklama ve dokümantasyon süreçlerine destek verdim.',
  ]

  return (
    <section id="deneyim" className="section experience-section">
      <div className="section-content">
        <div className="experience-header">
          <h2>Deneyim</h2>
        </div>

        <article className="experience-card" aria-label="Frontend Geliştirici Stajyeri deneyimi">
          <div className="experience-top">
            <div>
              <h3>Frontend Geliştirici Stajyeri</h3>
              <p className="experience-location">Yekaterinburg, Rusya</p>
            </div>
            <p className="experience-date">Ocak 2025 - Mayıs 2025</p>
          </div>

          <ul className="experience-list">
            {experienceHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}

export default Deneyim
