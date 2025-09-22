import { useState } from "react";
import Button from "../components/Button";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";

function Agregar() {
  const [TITLE, setTitle] = useState("");
  const [YEARS, setYears] = useState<number | "">("");
  const [RANKING, setRanking] = useState<number | "">("");
  const [ACTORS, setActors] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await axios.post("http://localhost:1234/catalogo", {
        TITLE,
        YEARS: Number(YEARS),
        RANKING: Number(RANKING),
        ACTORS,
      });

      setTimeout(() => setMessage(""), 2000);
      setMessage("Película agregada con éxito !!");
      setIsError(false);

      // limpiar formulario
      setTitle("");
      setYears("");
      setRanking("");
      setActors("");

      console.log("Respuesta backend:", res.data);
    } catch (err) {
      setTimeout(() => setMessage(""), 2000);
      setMessage("Error al guardar la película...");
      setIsError(true);
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow rounded p-4 mx-auto"
        style={{ maxWidth: "600px" }}
      >
        <form onSubmit={handleSubmit}>
          <h1 className="text-center mb-4">Agregar Película</h1>

          <div className="mb-3">
            <label className="form-label">Título</label>
            <input
              type="text"
              className="form-control"
              value={TITLE}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Spider-Man"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Año</label>
            <input
              type="number"
              className="form-control"
              value={YEARS}
              onChange={(e) => setYears(Number(e.target.value))}
              placeholder="Ej: 2024"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Ranking</label>
            <input
              type="number"
              className="form-control"
              value={RANKING}
              onChange={(e) => setRanking(Number(e.target.value))}
              placeholder="Ej: 8,5"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Actores</label>
            <input
              type="text"
              className="form-control"
              value={ACTORS}
              onChange={(e) => setActors(e.target.value)}
              placeholder="Ej: Tom Holland, Zendaya"
              required
            />
          </div>

          <AnimatePresence>
            {message && (
              <motion.p
                initial={{ opacity: 0, y: 0 }} // empieza invisible y ligeramente arriba
                animate={{ opacity: 1, y: 0 }} // entra suavemente
                exit={{ opacity: 0, y: 0 }} // sale suavemente hacia arriba
                transition={{ duration: 0.2 }} // duración de la animación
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
            <Button text="Guardar" type="submit" />
          </div>
        </form>
      </div>
    </div>
  );
}

export default Agregar;
