import { useState } from 'react'
import '../Doctor.css'
import fotoDoctor from '../assets/foto-doctor.jpg'

function Doctor({ onBack }) {
  const [selectedService, setSelectedService] = useState(null);

  const doctorData = {
    name: "Dr. Alfonso Tinajero Ordaz",
    specialty: "Especialista en Ortopedia y Traumatología",
    subspecialty: "Cirugía de Columna y Reemplazos Articulares",
    phone: "+524871234567",
    email: "contacto@drtinajero.com",
    location: "Rioverde, San Luis Potosí, México",
    whatsappMsg: "Buen día Dr. Sánchez, me gustaría solicitar información sobre una consulta de ortopedia.",
    services: [
      { title: "Cirugía de Reemplazo Articular", desc: "Prótesis de cadera y rodilla con técnicas de mínima invasión para una recuperación acelerada." },
      { title: "Traumatología Deportiva", desc: "Tratamiento avanzado de lesiones en atletas: ligamentos, meniscos y tendoscopía." },
      { title: "Cirugía de Columna", desc: "Corrección de hernias de disco y patologías degenerativas mediante microcirugía." },
      { title: "Manejo de Fracturas", desc: "Reducción y osteosíntesis de fracturas complejas con tecnología de punta." },
      { title: "Ortopedia Pediátrica", desc: "Corrección de deformidades congénitas y problemas de crecimiento en niños y adolescentes." },
      { title: "Infiltraciones Guiadas", desc: "Aplicación de ácido hialurónico y plasma rico en plaquetas para el desgaste articular." }
    ]
  };

  const handleCall = () => window.location.href = `tel:${doctorData.phone}`;

  const handleWhatsApp = (serviceTitle = "") => {
    const msg = serviceTitle ? `Solicito información sobre: ${serviceTitle}` : doctorData.whatsappMsg;
    const url = `https://wa.me/${doctorData.phone.replace('+', '')}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <main className="dr-container">
      <div className="dr-card">
        {/* Botón de Regreso al Home */}
        <button className="dr-back-btn" onClick={onBack}>
          <span className="back-icon">←</span> Directorio
        </button>

        <header className="dr-header">
          <div className="dr-photo-container">

            <img
              src={fotoDoctor}
              alt={doctorData.name}
              className="dr-photo"
              style={{ viewTransitionName: 'photo-rafael' }}
            />
          </div>
        </header>

        <section className="dr-content">
          <div className="dr-titles">
            <h1 className="dr-name">{doctorData.name}</h1>
            <p className="dr-spec">{doctorData.specialty}</p>
            <p className="dr-sub">{doctorData.subspecialty}</p>
          </div>

          <div className="dr-actions">
            <button className="dr-btn-main" onClick={handleCall}>
              Agendar Llamada
            </button>
            <button className="dr-btn-outline" onClick={() => handleWhatsApp()}>
              Mensaje Directo
            </button>
          </div>

          <div className="dr-divider"></div>

          <div className="dr-services-section">
            <div className="services-header-group">
              <h2 className="dr-label">Áreas de Especialidad</h2>
              <p className="dr-instruction">
                Seleccione en <span className="plus-icon-inline">+</span> para ver detalles
              </p>
            </div>

            <div className="dr-services-list">
              {doctorData.services.map((s, i) => (
                <div
                  key={i}
                  className="dr-service-item"
                  onClick={() => setSelectedService(s)}
                >
                  {/* El icono ahora va antes del texto */}
                  <div className="service-icon-wrapper prefix">
                    <svg viewBox="0 0 24 24" className="ortho-plus-icon">
                      <path d="M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" />
                    </svg>
                  </div>

                  <span className="service-title-text">{s.title}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="dr-footer">
          <p>📍 {doctorData.location}</p>
          <p className="dr-email">{doctorData.email}</p>
        </footer>
      </div>

      {/* Modal con contexto de navegación (Breadcrumb) */}
      {selectedService && (
        <div className="dr-modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="dr-modal-box" onClick={e => e.stopPropagation()}>
            <nav className="dr-modal-breadcrumb">
              Especialidades <span>/</span> {selectedService.title}
            </nav>

            <h3>{selectedService.title}</h3>
            <p>{selectedService.desc}</p>

            <button
              className="dr-btn-wa-modal"
              onClick={() => handleWhatsApp(selectedService.title)}
            >
              Consultar disponibilidad
            </button>
            <button className="dr-btn-close" onClick={() => setSelectedService(null)}>
              Cerrar detalles
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Doctor;