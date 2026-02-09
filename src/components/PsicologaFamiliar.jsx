import { useState } from 'react'
import '../Doctor.css'
import fotoPsicologa from '../assets/foto-psicologa.jpg'


function PsicologaFamiliar({ onBack }) {
  const [selectedService, setSelectedService] = useState(null);

  const data = {
    name: "Dra. Adriana del Pozo",
    specialty: "Psicología Familiar",
    subspecialty: "Especialista en Terapia Sistémica y de Pareja",
    phone: "+524870000000",
    email: "adriana.delpozo@clinica.com",
    location: "Rioverde, San Luis Potosí, México",
    services: [
      { title: "Terapia de Pareja", desc: "Intervención enfocada en mejorar la comunicación, resolver conflictos y fortalecer el vínculo afectivo." },
      { title: "Dinámicas Familiares", desc: "Acompañamiento para mejorar la convivencia y sanar relaciones entre padres e hijos." },
      { title: "Orientación para Padres", desc: "Asesoría en pautas de crianza, límites y manejo emocional en el hogar." },
      { title: "Resolución de Duelos", desc: "Apoyo profesional para familias en procesos de pérdida o transiciones difíciles." }
    ]
  };

  const handleWhatsApp = (s = "") => {
    const msg = s ? `Hola Dra. Adriana, me interesa: ${s}` : "Hola Dra. Adriana, deseo agendar una cita familiar.";
    window.open(`https://wa.me/${data.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <main className="dr-container" style={{ '--dr-gold': '#d4a373' }}>
      <div className="dr-card">
        <button className="dr-back-btn" onClick={onBack}>← Directorio</button>
        <header className="dr-header" style={{ background: '#6d597a' }}>
          <div className="dr-photo-container">
            <img 
              src={fotoPsicologa} 
              alt={data.name} 
              className="dr-photo" 
              style={{ viewTransitionName: 'photo-adriana' }} 
            />
          </div>
        </header>

        <section className="dr-content">
          <h1 className="dr-name">{data.name}</h1>
          <p className="dr-spec" style={{ color: '#d4a373' }}>{data.specialty}</p>
          <p className="dr-sub">{data.subspecialty}</p>

          <div className="dr-actions">
            <button className="dr-btn-main" style={{ background: '#6d597a' }} onClick={() => window.location.href = `tel:${data.phone}`}>Llamar</button>
            <button className="dr-btn-outline" style={{ borderColor: '#6d597a', color: '#6d597a' }} onClick={() => handleWhatsApp()}>WhatsApp</button>
          </div>

          <div className="dr-divider"></div>

          <div className="dr-services-section">
            <h2 className="dr-label">Servicios de Acompañamiento</h2>
            <div className="dr-services-list">
              {data.services.map((s, i) => (
                <div key={i} className="dr-service-item" onClick={() => setSelectedService(s)}>
                  <div className="service-icon-wrapper prefix" style={{ borderColor: '#d4a373' }}>
                    <span style={{ color: '#d4a373' }}>+</span>
                  </div>
                  <span className="service-title-text">{s.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {selectedService && (
        <div className="dr-modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="dr-modal-box">
            <nav className="dr-modal-breadcrumb">Familiar <span>/</span> {selectedService.title}</nav>
            <h3 style={{ color: '#6d597a' }}>{selectedService.title}</h3>
            <p>{selectedService.desc}</p>
            <button className="dr-btn-wa-modal" style={{ background: '#6d597a' }} onClick={() => handleWhatsApp(selectedService.title)}>Consultar</button>
            <button className="dr-btn-close" onClick={() => setSelectedService(null)}>
              Cerrar detalles
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default PsicologaFamiliar;