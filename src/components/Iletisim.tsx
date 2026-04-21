function Iletisim() {
  return (
    <section id="iletisim" className="section contact-section">
      <div className="section-content">
        <div className="contact-header">
          <h2>İletişim</h2>
          <p>Yeni projeler, iş birlikleri veya kariyer fırsatları için benimle iletişime geçebilirsiniz.</p>
        </div>

        <div className="contact-grid">
          <a className="contact-card" href="mailto:elifzelalmuduroglu@gmail.com">
            <p className="contact-label">E-posta</p>
            <p className="contact-value">elifzelalmuduroglu@gmail.com</p>
          </a>

          <a
            className="contact-card"
            href="https://linkedin.com/in/elifzelalmuduroglu"
            target="_blank"
            rel="noreferrer"
          >
            <p className="contact-label">LinkedIn</p>
            <p className="contact-value">linkedin.com/in/elifzelalmuduroglu</p>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Iletisim
