import { useParams, Link, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import './DetailPage.css';

export const DetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentId = parseInt(id, 10);

  // Reutilizamos el hook useFetch en la segunda vista
  const { data: character, loading, error } = useFetch(
    `https://rickandmortyapi.com/api/character/${currentId}`
  );

  const handlePrev = () => {
    if (currentId > 1) {
      navigate(`/personaje/${currentId - 1}`);
    }
  };

  const handleNext = () => {
    navigate(`/personaje/${currentId + 1}`);
  };

  if (loading) {
    return (
      <div className="detail-container">
        <p className="status-message">Cargando detalles del personaje...</p>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="detail-container">
        <p className="status-message error">
          Ocurrió un error al cargar el personaje.
        </p>
        <Link to="/" className="btn-back">
          ← Volver al inicio
        </Link>
      </div>
    );
  }

  // Extraemos las IDs de los episodios desde las URLs de la API
  const episodeIds = character.episode.map((epUrl) =>
    epUrl.split('/').pop()
  );

  return (
    <div className="detail-container">
      {/* Barra superior con botón Volver y Paginador de Detalle */}
      <div className="detail-header-actions">
        <Link to="/" className="btn-back">
          ← Volver al listado
        </Link>

        <div className="detail-nav-buttons">
          <button
            className="btn-nav"
            onClick={handlePrev}
            disabled={currentId <= 1}
          >
            ← Anterior
          </button>
          <button className="btn-nav" onClick={handleNext}>
            Siguiente →
          </button>
        </div>
      </div>

      <div className="detail-card">
        <img
          src={character.image}
          alt={character.name}
          className="detail-image"
        />

        <div className="detail-info">
          <h2>{character.name}</h2>

          <span
            className={`detail-badge badge-${character.status.toLowerCase()}`}
          >
            ● {character.status}
          </span>

          <div className="detail-grid">
            <div className="detail-item">
              <span>Especie</span>
              <strong>{character.species}</strong>
            </div>

            <div className="detail-item">
              <span>Género</span>
              <strong>{character.gender}</strong>
            </div>

            <div className="detail-item">
              <span>Origen</span>
              <strong>{character.origin?.name}</strong>
            </div>

            <div className="detail-item">
              <span>Última ubicación</span>
              <strong>{character.location?.name}</strong>
            </div>
          </div>

          {/* Listado de Episodios Relacionados */}
          <div className="episodes-section">
            <h3>Episodios ({episodeIds.length})</h3>
            <div className="episodes-list">
              {episodeIds.map((epId) => (
                <span key={epId} className="episode-pill">
                  Episodio {epId}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};