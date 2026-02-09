import { useState } from 'react'
import '../Enfermera.css'
import fotoPerfil from '../assets/foto.png'

function Enfermera({ onBack }) {
  const [selectedService, setSelectedService] = useState(null);

  const contactData = {
    name: "Carolina López Álvarez",
    specialty: "Licenciada en Enfermería",
    phone: "+524871137531",
    email: "lic_carolinalpz@hotmail.com",
    location: "Rioverde, San Luis Potosí, México",
    whatsappMsg: "Hola, me gustaría agendar una consulta médica.",
    services: [
      { title: "Cuidados Post-operatorios", desc: "Atención integral tras cirugías: curaciones, manejo de dolor y administración de medicamentos." },
      { title: "Aplicación de Inyecciones", desc: "Administración segura vía intramuscular, subcutánea o intradérmica con técnica profesional." },
      { title: "Terapia Intravenosa", desc: "Instalación de vías venosas para administración de sueros o medicamentos." },
      { title: "Curación de Heridas", desc: "Tratamiento especializado de heridas quirúrgicas o crónicas con material estéril." },
      { title: "Monitoreo de Signos Vitales", desc: "Control de presión arterial, frecuencia cardíaca y saturación de oxígeno." },
      { title: "Cateterismo y Sondas", desc: "Instalación y mantenimiento de sondas vesicales o nasogástricas con higiene estricta." }
    ]
  };

  const handleCall = () => window.location.href = `tel:${contactData.phone}`;
  const handleWhatsApp = (serviceTitle = "") => {
    const customMsg = serviceTitle ? `Hola, me interesa el servicio de: ${serviceTitle}` : contactData.whatsappMsg;
    const url = `https://wa.me/${contactData.phone.replace('+', '')}?text=${encodeURIComponent(customMsg)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="app-wrapper">
      <div className="main-card">
        {/* Botón de Regreso */}
        <button className="back-to-home" onClick={onBack}>
          ← Directorio
        </button>

        <header className="profile-header">
          <div className="header-bg"></div>
          <div className="profile-wrapper">
            <img
              src={fotoPerfil}
              alt={contactData.name}
              className="profile-img"
              style={{ viewTransitionName: 'photo-carolina' }}
            />
            <div className="online-badge"></div>
          </div>
        </header>

        <section className="profile-info">
          <h1 className="name-title">{contactData.name}</h1>
          <div className="badge-specialty">{contactData.specialty}</div>
          <p className="location-text">📍 {contactData.location}</p>

          <div className="action-grid">
            <button className="btn-primary" onClick={handleCall}>Llamar</button>
            <button className="btn-secondary" onClick={() => handleWhatsApp()}>WhatsApp</button>
          </div>
        </section>

        {/* Diseño Anterior de Servicios (Tags/Pastillas) */}
        <section className="services-section">
          <h2 className="section-label">Servicios Profesionales</h2>
          <div className="services-grid">
            {contactData.services.map((service, index) => (
              <button
                key={index}
                className="service-card-tag"
                onClick={() => setSelectedService(service)}
              >
                <span className="service-icon-plus">✚</span>
                {service.title}
              </button>
            ))}
          </div>
        </section>

        <footer className="contact-footer">
          <div className="contact-row">
            <span>📧</span> {contactData.email}
          </div>
        </footer>
      </div>

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="modal-context-path">
              Servicios <span>/</span> {selectedService.title}
            </div>
            <div className="handle"></div>
            <h3>{selectedService.title}</h3>
            <p>{selectedService.desc}</p>
            <button
              className="btn-whatsapp-modal"
              onClick={() => handleWhatsApp(selectedService.title)}
            >
              Consultar Disponibilidad
            </button>
            <button className="btn-close-flat" onClick={() => setSelectedService(null)}>Cerrar</button>
          </div>
        </div>
      )}
    </main>
  )
}

export default Enfermera