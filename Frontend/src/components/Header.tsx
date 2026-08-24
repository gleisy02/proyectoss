interface Props {
  onNuevo: () => void;
}

export default function Header({ onNuevo }: Props) {
  return (
    <header className="header">
      <span className="header-burbuja header-burbuja-1" />
      <span className="header-burbuja header-burbuja-2" />
      <span className="header-burbuja header-burbuja-3" />

      <div className="header-contenido">
        <div className="header-marca">
          <span className="header-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 6.5v11" />
              <path d="M15 9.25c0-1.1-1.34-2-3-2s-3 .9-3 2 1.34 2 3 2 3 .9 3 2-1.34 2-3 2-3-.9-3-2" />
            </svg>
          </span>
          <div className="header-titulos">
            <h1>Finanzas Personales</h1>
            <p>Lleva el control de tus ingresos y gastos</p>
          </div>
        </div>

        <button className="btn header-btn" onClick={onNuevo}>
          + Nuevo movimiento
        </button>
      </div>

      <svg className="header-ola" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M0,50 C240,95 480,5 720,35 C960,65 1200,80 1440,40 L1440,90 L0,90 Z"
          fill="#caf0f8"
        />
      </svg>
    </header>
  );
}
