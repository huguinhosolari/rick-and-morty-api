import React, {use, useEffect, useState} from "react";
import { getCharacters } from "./api/rm.js";
import CharacterCard from "./components/CharacterCard.jsx";
import "./App.css";

export default function App() {
    const [name, setName] = useState("");
    const [status, setStatus] = useState(""); // alive | dead | unknown | ""
    const [page, setPage] = useState(1);

    const [data, setData] = useState(null);   // { info, results }
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // EFECTO PARA RESETEAR LA PAGINA CUANDO CAMBIE EL FILTRO DE BUSQUEDA
    useEffect(() => { setPage(1); }, [name, status]);

    // EFECTO PARA CARGAR LOS PERSONAJES
    useEffect(() => {
    let cancelled = false;
      (async () => {
      setLoading(true);
      setError("");
         try {
        const res = await getCharacters({ page, name, status });
        if (!cancelled) setData(res);
      } catch (err) {
        // Si no hay resultados, la API responde 404
        if (!cancelled) {
          if (err?.response?.status === 404) {
            setData({ info: { pages: 0 }, results: [] });
          } else {
            setError("Ocurrió un problema al cargar. Intenta nuevamente.");
          }
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => { cancelled = true; };
}, [page, name, status]);

  const totalPages = data?.info?.pages ?? 0;

  const debounceName = useDebounce(name, 0);
  
  return (
    <main className="page">
      <header className="hero">
        <h1>Personajes de Rick & Morty</h1>
        <p className="muted">React + Axios + RickAndMortyAPI (GET)</p>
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
          <p className="muted">Cargando…</p>
        </div>
      )}

      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <>
          {data?.results?.length ? (
            <>
              <section className="grid">
                {data.results.map((c) => (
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


function useDebounce(value, ms = 0) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setV(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return v;
}
    

