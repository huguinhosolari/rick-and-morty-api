import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllCharacters } from "./redux/features/charactersSlice";
import CharacterCard from "./components/CharacterCard";
import "./App.css"

export default function App() {
  const dispatch = useDispatch();
  const { all: characters, loading, error } = useSelector(
    (state) => state.characters
  );

  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (!characters.length) dispatch(fetchAllCharacters());
  }, [dispatch, characters.length]);

  const filteredCharacters = useMemo(() => {
    return characters.filter((c) => {
      const matchName = c.name.toLowerCase().includes(name.toLowerCase());
      const matchStatus = status ? c.status.toLowerCase() === status : true;
      return matchName && matchStatus;
    });
  }, [characters, name, status]);

  // PAGINACIÓN LOCAL
  const totalPages = Math.ceil(filteredCharacters.length / 20);
  const paginatedCharacters = useMemo(() => {
    const start = (page - 1) * 20;
    return filteredCharacters.slice(start, start + 20);
  }, [filteredCharacters, page]);

  useEffect(() => setPage(1), [name, status]);

  return (
    <main className="page">
      <header className="hero">
        <h1>Personajes de Rick & Morty</h1>
        <p className="muted">React + Redux + Axios</p>
      </header>

      <section className="toolbar">
        <input
          className="input"
          placeholder="Buscar por nombre…"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="input"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="alive">Alive</option>
          <option value="dead">Dead</option>
          <option value="unknown">Unknown</option>
        </select>
      </section>

      {loading && (
        <div className="center">
          <div className="loader" />
          <p className="muted">Cargando personajes…</p>
        </div>
      )}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          {paginatedCharacters.length ? (
            <>
              <section className="grid">
                {paginatedCharacters.map((c) => (
                  <CharacterCard key={c.id} character={c} />
                ))}
              </section>

              <nav className="pager">
                <button
                  className="btn"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  ← Anterior
                </button>
                <span className="muted">
                  Página <strong>{page}</strong> de <strong>{totalPages}</strong>
                </span>
                <button
                  className="btn"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                >
                  Siguiente →
                </button>
              </nav>
            </>
          ) : (
            <div className="center">
              <p className="muted">Sin resultados con esos filtros.</p>
            </div>
          )}
        </>
      )}
    </main>
  );
}
