import React from 'react';

function App() {
  const CONFIG = {
    title: "IGNITE",
    handle: "@ignite.agenciaa",
    slogan: "LLEVAMOS TU MARCA AL SIGUIENTE NIVEL",
    whatsappNumber: "51964116691",
    igLink: "https://www.instagram.com/ignite.agenciaa/",
    footerTitle: "IGNITE AGENCIA",
    footerText: "Marketing | Branding | Desarrollo"
  };

  const waLink = (message) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="container">
      <header className="profile">
        <div className="logo-container">
          <img src="/LOGO%20IGNITE%20SIN%20FONDO%20BLANCO.png" alt="IGNITE Logo" className="logo-img" />
        </div>
        <h1 className="brand-title">{CONFIG.title}</h1>
        <a href={CONFIG.igLink} target="_blank" rel="noopener noreferrer" className="handle">
          {CONFIG.handle}
        </a>
        <h2 className="slogan">{CONFIG.slogan}</h2>
        <a href={waLink("Hola IGNITE! Quiero potenciar mi marca.")} target="_blank" rel="noopener noreferrer" className="main-cta">
          Contactar por WhatsApp
        </a>
      </header>

      <main className="services-section">
        <h3 className="section-title">NUESTROS SERVICIOS</h3>
        
        {/* AGENCIA PRO */}
        <a href={waLink("Hola IGNITE! Me interesa información sobre el plan AGENCIA PRO.")} target="_blank" rel="noopener noreferrer" className="service-card" style={{ backgroundImage: 'url("/Flayer%20terminado%203.png")', backgroundPosition: 'center 15%' }}>
          <div className="service-overlay">
            <div className="service-content">
              <h4 className="service-name">AGENCIA PRO</h4>
              <p className="service-desc">Gestión integral para crecer con estrategia, tráfico y acompañamiento.</p>
              <div className="service-ideal">
                <strong>Ideal para:</strong> Marcas que quieren escalar con una estructura más completa.
              </div>
              <div className="service-cta">Saber más</div>
            </div>
          </div>
        </a>

        {/* AGENCIA EMPRENDEDOR */}
        <a href={waLink("Hola IGNITE! Me interesa el plan AGENCIA EMPRENDEDOR.")} target="_blank" rel="noopener noreferrer" className="service-card" style={{ backgroundImage: 'url("/Flayer%20terminado%202.png")', backgroundPosition: 'center 20%' }}>
          <div className="service-overlay">
            <div className="service-content">
              <h4 className="service-name">AGENCIA EMPRENDEDOR</h4>
              <p className="service-desc">Gestión de campañas para empezar a vender con orden y enfoque.</p>
              <div className="service-ideal">
                <strong>Ideal para:</strong> Negocios que ya quieren moverse en digital sin irse al plan más completo.
              </div>
              <div className="service-cta">Saber más</div>
            </div>
          </div>
        </a>

        {/* CAMPAÑA EXPRESS */}
        <a href={waLink("Hola IGNITE! Me interesa el plan CAMPAÑA EXPRESS.")} target="_blank" rel="noopener noreferrer" className="service-card" style={{ backgroundImage: 'url("/Flayer%20terminado%201.png")', backgroundPosition: 'center 10%' }}>
          <div className="service-overlay">
            <div className="service-content">
              <h4 className="service-name">CAMPAÑA EXPRESS</h4>
              <p className="service-desc">Creación o ajuste puntual de campañas para salir rápido al mercado.</p>
              <div className="service-ideal">
                <strong>Ideal para:</strong> Quienes necesitan lanzar, destrabar o corregir campañas sin perder tiempo.
              </div>
              <div className="service-cta">Saber más</div>
            </div>
          </div>
        </a>

        {/* CONTENIDO */}
        <a href={waLink("Hola IGNITE! Me interesa el plan de CONTENIDO.")} target="_blank" rel="noopener noreferrer" className="service-card" style={{ backgroundImage: 'url("/Flayer%20terminado%204.png")', backgroundPosition: 'center 25%' }}>
          <div className="service-overlay">
            <div className="service-content">
              <h4 className="service-name">CONTENIDO</h4>
              <p className="service-desc">Piezas enfocadas en conversión para anuncios y redes.</p>
              <div className="service-ideal">
                <strong>Ideal para:</strong> Marcas que necesitan contenido que no solo se vea bien, sino que ayude a vender.
              </div>
              <div className="service-cta">Saber más</div>
            </div>
          </div>
        </a>

        {/* COMBO EXPRESS + CONTENIDO */}
        <a href={waLink("Hola IGNITE! Me interesa el COMBO EXPRESS + CONTENIDO.")} target="_blank" rel="noopener noreferrer" className="service-card" style={{ backgroundImage: 'url("/Flayer%20terminado%205.png")', backgroundPosition: 'center 30%' }}>
          <div className="service-overlay">
            <div className="service-content">
              <h4 className="service-name">COMBO EXPRESS + CONTENIDO</h4>
              <p className="service-desc">Campaña rápida más pieza creativa lista para anunciar.</p>
              <div className="service-ideal">
                <strong>Ideal para:</strong> Quienes necesitan activar una campaña con una base creativa ya resuelta.
              </div>
              <div className="service-cta">Saber más</div>
            </div>
          </div>
        </a>

      </main>

      <footer className="footer-info">
        <div className="footer-title">{CONFIG.footerTitle}</div>
        <div className="footer-text">{CONFIG.footerText}</div>
      </footer>
    </div>
  );
}

export default App;
