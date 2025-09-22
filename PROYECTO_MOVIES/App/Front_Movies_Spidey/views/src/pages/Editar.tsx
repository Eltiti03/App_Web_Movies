import { useState } from "react";
import Button from "../components/Button";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";

function Editar() {
  const [id, setId] = useState("");
  const [titulo, setTitulo] = useState("");
  const [anio, setAnio] = useState<number | "">("");
  const [ranking, setRanking] = useState<number | "">("");
  const [actores, setActores] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    interface MovieUpdate {
      TITLE?: string;
      YEARS?: number;
      RANKING?: number;
      ACTORS?: string;
    }

    const data: MovieUpdate = {};

    if (titulo) data.TITLE = titulo;
    if (anio !== "") data.YEARS = Number(anio);
    if (ranking !== "") data.RANKING = Number(ranking);
    if (actores) data.ACTORS = actores;

    try {
      const res = await axios.patch(
        `http://localhost:1234/catalogo/cargados/${id}`,
        data
      );

      setMessage("Película actualizada con éxito!!");
      setIsError(false);

      setId("");
      setTitulo("");
      setAnio("");
      setRanking("");
      setActores("");

      console.log("Respuesta backend:", res.data);
    } catch (error) {
      setMessage("Error al editar la película...");
      setIsError(true);
      console.error(error);
    } finally {
      setTimeout(() => setMessage(""), 1700);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow rounded p-4 mx-auto bg-light"
        style={{ maxWidth: "600px" }}
      >
        <form onSubmit={handleSubmit}>
          <h1 className="text-center mb-4">Editar Película</h1>

          <div className="mb-3">
            <label className="form-label">ID de la Película</label>
            <input
              type="text"
              className="form-control"
              value={id}
              onChange={(e) => setId(e.target.value)}
              placeholder="Ej: 550e8400-e29b-41d4-a716-446655440000"
              required
            />
            <div className="form-text">
              Ingrese el ID único (UUID) de la película que desea editar.
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Título</label>
            <input
              type="text"
              className="form-control"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              placeholder="Ej: Spider-Man"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Año</label>
            <input
              type="number"
              className="form-control"
              value={anio}
              onChange={(e) =>
                setAnio(e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="Ej: 2024"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Ranking</label>
            <input
              type="number"
              className="form-control"
              value={ranking}
              onChange={(e) =>
                setRanking(e.target.value === "" ? "" : Number(e.target.value))
              }
              step="0.1"
              placeholder="Ej: 8.5"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Actores</label>
            <input
              type="text"
              className="form-control"
              value={actores}
              onChange={(e) => setActores(e.target.value)}
              placeholder="Ej: Tom Holland, Zendaya"
            />
          </div>

          <AnimatePresence>
            {message && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                style={{
                  marginTop: "10px",
                  color: isError ? "red" : "green",
                  fontWeight: "bold",
                  textAlign: "center",
                }}
              >
                {message}
              </motion.p>
            )}
          </AnimatePresence>

          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button text="Guardar Cambios" type="submit" />
            {/*<Button text="Cancelar" type="reset" />*/}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Editar;
