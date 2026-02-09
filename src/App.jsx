import { useState } from 'react'
import './App.css'

// Importación de componentes de cada especialista
import Enfermera from './components/Enfermera'
import Doctor from './components/Doctor'
import Psicologa from './components/Psicologa'
import Urologo from './components/Urologo'
import PsicologaFamiliar from './components/PsicologaFamiliar'

// Importación de activos visuales
import fotoDoctor from './assets/foto-doctor.jpg'
import fotoEnfermera from './assets/foto.png'
import fotoAna from './assets/foto-ana.jpg'
import fotoAntonio from './assets/foto-antonio.jpg'
import fotoPsicologa from './assets/foto-psicologa.jpg'

/**
 * Catálogo de especialistas de la clínica
 */
const specialists = [
  {
    id: 'rafael',
    name: "Dr. Alfonso Tinajero Ordaz",
    spec: "Ortopedia y Traumatología",
    type: "Doctor",
    img: fotoDoctor
  },
  
  {
    id: 'ana',
    name: "Dra. Ana Leticia Rodríguez",
    spec: "Psicología Jurídica",
    type: "Doctora",
    img: fotoAna
  },
  {
    id: 'antonio',
    name: "Dr. Antonio Del Pozo",
    spec: "Urología",
    type: "Doctor",
    img: fotoAntonio
  },
  {
    id: 'adriana',
    name: "Dra. Adriana del Pozo",
    spec: "Psicología Familiar y de Pareja",
    type: "Doctora",
    img: fotoPsicologa
  },
  {
    id: 'carolina',
    name: "Lic. Carolina López Álvarez",
    spec: "Licenciada en Enfermería",
    type: "Enfermería",
    img: fotoEnfermera
  }
];

function App() {
  const [view, setView] = useState('catalog');

  /**
   * Manejador de navegación con soporte para View Transitions API
   */
  const handleNavigate = (id) => {
    if (!document.startViewTransition) {
      setView(id);
      return;
    }
    document.startViewTransition(() => {
      setView(id);
    });
  };

  // Lógica de ruteo dinámico
  const renderView = () => {
    switch (view) {
      case 'rafael':
        return <Doctor onBack={() => handleNavigate('catalog')} />;
      case 'carolina':
        return <Enfermera onBack={() => handleNavigate('catalog')} />;
      case 'ana':
        return <Psicologa onBack={() => handleNavigate('catalog')} />;
      case 'antonio':
        return <Urologo onBack={() => handleNavigate('catalog')} />;
      case 'adriana':
        return <PsicologaFamiliar onBack={() => handleNavigate('catalog')} />;
      default:
        return (
          <div className="catalog-container">
            <header className="catalog-header">
              <p className="header-label">Servicios Profesionales</p>
              <h1>Directorio de<br /> Especialistas</h1>
            </header>

            <div className="catalog-grid">
              {specialists.map((s) => (
                <article
                  key={s.id}
                  className="mini-card"
                  onClick={() => handleNavigate(s.id)}
                >
                  <div className="img-frame">
                    <img
                      src={s.img}
                      alt={s.name}
                      className="mini-img"
                      style={{ viewTransitionName: `photo-${s.id}` }}
                    />
                  </div>

                  <div className="mini-info">
                    <header>
                      <span className="mini-type">{s.type}</span>
                      <h3>{s.name}</h3>
                      <p className="mini-spec">{s.spec}</p>
                    </header>

                    <footer className="card-footer">
                      <button className="btn-view">
                        Ver Perfil <span>→</span>
                      </button>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <main className="app-main-wrapper">
      {renderView()}
    </main>
  );
}

export default App;