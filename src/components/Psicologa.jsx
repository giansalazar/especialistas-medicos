import { useState } from 'react'
import '../Doctor.css' // Reutilizamos estilos base
import fotoAna from '../assets/foto-ana.jpg'

function Psicologa({ onBack }) {
  const [selectedService, setSelectedService] = useState(null);

  const data = {
    name: "Dra. Ana Leticia Rodríguez",
    specialty: "Psicología Jurídica y Forense",
    subspecialty: "Peritajes Psicológicos y Asesoría Legal",
    phone: "+524870000000",
    email: "ana.rodriguez@clinica.com",
    location: "Rioverde, San Luis Potosí, México",
    services: [
      { title: "Evaluación Pericial Psicológica", desc: "Realización de informes periciales para procesos judiciales en materia familiar, civil y penal." },
      { title: "Psicología Forense", desc: "Análisis del comportamiento humano en el ámbito legal y auxilio en la toma de decisiones judiciales." },
      { title: "Asesoría a Abogados", desc: "Consultoría técnica sobre perfiles psicológicos y análisis de testimonios en procesos legales." },
      { title: "Terapia de Mediación", desc: "Intervención psicológica enfocada en la resolución de conflictos antes de llegar a instancias judiciales." }
    ]
  };

  const handleWhatsApp = (s = "") => {
    const msg = s ? `Información sobre: ${s}` : "Buen día Dra. Ana, solicito información.";
    window.open(`https://wa.me/${data.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <main className="dr-container" style={{ '--dr-gold': '#a89078' }}>
      <div className="dr-card">
        <button className="dr-back-btn" onClick={onBack}>← Directorio</button>
        <header className="dr-header" style={{ background: '#4a4e54' }}>
          <div className="dr-photo-container">
            <img src={fotoAna} alt={data.name} className="dr-photo" style={{ viewTransitionName: 'photo-ana' }} />
          </div>
        </header>

        <section className="dr-content">
          <h1 className="dr-name">{data.name}</h1>
          <p className="dr-spec">{data.specialty}</p>
          <p className="dr-sub">{data.subspecialty}</p>

          <div className="dr-actions">
            <button className="dr-btn-main" onClick={() => window.location.href = `tel:${data.phone}`}>Agendar Consulta</button>
            <button className="dr-btn-outline" onClick={() => handleWhatsApp()}>Mensaje Directo</button>
          </div>

          <div className="dr-divider"></div>

          <div className="dr-services-section">
            <h2 className="dr-label">Especialidades Jurídicas</h2>
            <div className="dr-services-list">
              {data.services.map((s, i) => (
                <div key={i} className="dr-service-item" onClick={() => setSelectedService(s)}>
                  <div className="service-icon-wrapper prefix"><span style={{ color: '#a89078' }}>+</span></div>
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
            <nav className="dr-modal-breadcrumb">Psicología <span>/</span> {selectedService.title}</nav>
            <h3>{selectedService.title}</h3>
            <p>{selectedService.desc}</p>
            <button className="dr-btn-wa-modal" onClick={() => handleWhatsApp(selectedService.title)}>Consultar detalles</button>
            <button className="dr-btn-close" onClick={() => setSelectedService(null)}>
              Cerrar detalles
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Psicologa;