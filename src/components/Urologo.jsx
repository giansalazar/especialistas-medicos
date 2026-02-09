import { useState } from 'react'
import '../Doctor.css'
import fotoAntonio from '../assets/foto-antonio.jpg'

function Urologo({ onBack }) {
  const [selectedService, setSelectedService] = useState(null);

  const data = {
    name: "Dr. Antonio Del Pozo",
    specialty: "Urología Especializada",
    subspecialty: "Endourología y Cirugía Robótica",
    phone: "+524870000000",
    email: "antonio.pozo@clinica.com",
    location: "Rioverde, San Luis Potosí, México",
    services: [
      { title: "Cálculos Renales", desc: "Tratamiento avanzado mediante láser y técnicas de mínima invasión (Endourología)." },
      { title: "Patología de Próstata", desc: "Diagnóstico oportuno y tratamiento médico o quirúrgico de hiperplasia prostática." },
      { title: "Urología Oncológica", desc: "Manejo integral de tumores en riñón, vejiga, próstata y testículos." },
      { title: "Salud Masculina", desc: "Atención especializada en disfunción eréctil, infertilidad y vasectomía sin bisturí." }
    ]
  };

  const handleWhatsApp = (s = "") => {
    const msg = s ? `Solicito información sobre: ${s}` : "Buen día Dr. Antonio, me gustaría agendar cita.";
    window.open(`https://wa.me/${data.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <main className="dr-container" style={{ '--dr-gold': '#00838f' }}>
      <div className="dr-card">
        <button className="dr-back-btn" onClick={onBack}>← Directorio</button>
        <header className="dr-header" style={{ background: '#002f35' }}>
          <div className="dr-photo-container">
            <img src={fotoAntonio} alt={data.name} className="dr-photo" style={{ viewTransitionName: 'photo-antonio' }} />
          </div>
        </header>

        <section className="dr-content">
          <h1 className="dr-name">{data.name}</h1>
          <p className="dr-spec" style={{ color: '#00838f' }}>{data.specialty}</p>
          <p className="dr-sub">{data.subspecialty}</p>

          <div className="dr-actions">
            <button className="dr-btn-main" style={{ background: '#002f35' }} onClick={() => window.location.href = `tel:${data.phone}`}>Llamar Consultorio</button>
            <button className="dr-btn-outline" style={{ borderColor: '#002f35', color: '#002f35' }} onClick={() => handleWhatsApp()}>WhatsApp</button>
          </div>

          <div className="dr-divider"></div>

          <div className="dr-services-section">
            <h2 className="dr-label">Procedimientos Especializados</h2>
            <div className="dr-services-list">
              {data.services.map((s, i) => (
                <div key={i} className="dr-service-item" onClick={() => setSelectedService(s)}>
                  <div className="service-icon-wrapper prefix" style={{ borderColor: '#00838f' }}><span style={{ color: '#00838f' }}>+</span></div>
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
            <nav className="dr-modal-breadcrumb">Urología <span>/</span> {selectedService.title}</nav>
            <h3 style={{ color: '#00838f' }}>{selectedService.title}</h3>
            <p>{selectedService.desc}</p>
            <button className="dr-btn-wa-modal" style={{ background: '#00838f' }} onClick={() => handleWhatsApp(selectedService.title)}>Consultar disponibilidad</button>
            <button className="dr-btn-close" onClick={() => setSelectedService(null)}>
              Cerrar detalles
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Urologo;