import { useFetch } from '../hooks/useFetch';
import { useRickStore } from '../store/useRickStore';
import { Link } from 'react-router-dom';
import './HomePage.css';

export const HomePage = () => {
  const {
    searchTerm,
    status,
    species,
    gender,
    currentPage,
    setSearchTerm,
    setStatus,
    setSpecies,
    setGender,
    setCurrentPage,
    resetFilters,
  } = useRickStore();

  const queryParams = new URLSearchParams({
    page: currentPage,
    ...(searchTerm && { name: searchTerm }),
    ...(status && { status }),
    ...(species && { species }),
    ...(gender && { gender }),
  }).toString();

  const apiUrl = `https://rickandmortyapi.com/api/character/?${queryParams}`;
  const { data, loading, error } = useFetch(apiUrl);

  const characters = data?.results || [];
  const info = data?.info;

  return (
    <div className="home-container">
    <div className='content'>
      <header className="home-header">
        <h1>Rick and Morty Explorer</h1>
        <p style={{color:'white'}}>Encuentra a tus personajes favoritos de la serie</p>
      </header>

      {/* Panel de Filtros Combinados */}
      <section className="filters-container">
        <input
          type="text"
          className="filter-input"
          placeholder="Buscar por nombre..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos los Estados</option>
          <option value="alive">Vivo (Alive)</option>
          <option value="dead">Muerto (Dead)</option>
          <option value="unknown">Desconocido</option>
        </select>

        <select
          className="filter-select"
          value={species}
          onChange={(e) => setSpecies(e.target.value)}
        >
          <option value="">Todas las Especies</option>
          <option value="human">Humano</option>
          <option value="alien">Alien</option>
          <option value="humanoid">Humanoide</option>
          <option value="poopybutthole">Poopybutthole</option>
          <option value="mythological">Mitológico</option>
          <option value="robot">Robot</option>
          <option value="cronenberg">Cronenberg</option>
          <option value="disease">Enfermedad</option>
          <option value="unknown">Desconocida</option>
        </select>

        <select
          className="filter-select"
          value={gender}
          onChange={(e) => setGender(e.target.value)}
        >
          <option value="">Todos los Géneros</option>
          <option value="female">Femenino</option>
          <option value="male">Masculino</option>
          <option value="genderless">Sin Género</option>
          <option value="unknown">Desconocido</option>
        </select>

        <button className="btn-reset" onClick={resetFilters}>
          Limpiar Filtros
        </button>
      </section>
      {/* Paginación */}
          <div className="pagination">
            <button
              className="btn-pagination"
              disabled={!info?.prev}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Anterior
            </button>
            <span>
              Página {currentPage} de {info?.pages || 1}
            </span>
            <button
              className="btn-pagination"
              disabled={!info?.next}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Siguiente
            </button>
          </div>

      </div>

      {/* Estados de Carga y Error */}
      {loading && <p className="status-message">Cargando personajes...</p>}

      {error && !loading && (
        <p className="status-message error">
          No se encontraron personajes con esos criterios de búsqueda.
        </p>
      )}

      {/* Grilla de Personajes */}
      {!loading && !error && (
        <>
          <div className="characters-grid">
            {characters.map((char) => (
              <div key={char.id} className="character-card">
                <img
                  src={char.image}
                  alt={char.name}
                  className="character-image"
                />
                <div className="character-info">
                  <h3>{char.name}</h3>
                  <p>
                    <strong>Estado:</strong> {char.status} - {char.species}
                  </p>
                  <Link to={`/personaje/${char.id}`} className="btn-detail">
                    Ver Detalle
                  </Link>
                </div>
              </div>
            ))}
          </div>

          
        </>
      )}
    </div>
  );
};