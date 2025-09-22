import { useEffect, useState } from "react";
import axios from "axios";

interface Movie {
  IMDB_ID: string;
  TITLE: string;
  YEARS: number;
  RANKING: number;
  ACTORS: string;
}

function Consultar() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    axios
      .get<Movie[]>("http://localhost:1234/catalogo/cargados")
      .then((res) => setMovies(res.data))
      .catch((err) => console.error("Error cargando películas:", err));
  }, []);

  return (
    <div className="container mt-5">
      <div
        className="card shadow rounded p-4 mx-auto bg-light"
        style={{ maxWidth: "900px" }}
      >
        <div className="table-responsive">
          <h1 className="text-center mb-4">Consulta de Películas</h1>
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>ID</th>
                <th>Título</th>
                <th>Año</th>
                <th>Ranking</th>
                <th>Actores</th>
              </tr>
            </thead>
            <tbody>
              {movies.map((movie) => (
                <tr key={movie.IMDB_ID}>
                  <td className="text-muted small">{movie.IMDB_ID}</td>
                  <td>{movie.TITLE}</td>
                  <td>{movie.YEARS}</td>
                  <td>{movie.RANKING}</td>
                  <td>{movie.ACTORS}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Consultar;
