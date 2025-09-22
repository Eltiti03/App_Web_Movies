import { useState } from "react";
import Button from "../components/Button";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";

function Eliminar() {
  const [IMDB_ID, setId] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.delete(`http://localhost:1234/catalogo/cargados/${IMDB_ID}`);
      setMessage("Película eliminada con éxito!!");
      setIsError(false);

      setTimeout(() => setMessage(""), 2000);
      setId("");
    } catch (err) {
      setMessage("Error al eliminar la película...");
      setIsError(true);
      setTimeout(() => setMessage(""), 2000);
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="card shadow rounded p-4 mx-auto bg-light"
        style={{ maxWidth: "600px" }}
      >
        <form onSubmit={handleSubmit}>
          <h1 className="text-center mb-4">Eliminar Película</h1>

          <div className="mb-3">
            <label className="form-label">ID de la Película</label>
            <input
              type="text"
              className="form-control"
              value={IMDB_ID}
              onChange={(e) => setId(e.target.value)}
              placeholder="Ej: 550e8400-e29b-41d4-a716-446655440000"
              required
            />
            <div className="form-text text-danger">
              ⚠️ Ingrese el ID único (UUID) de la película que desea eliminar.
            </div>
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
            <Button text="Eliminar" type="submit" />
            {/*<Button text="Cancelar" type="reset" />*/}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Eliminar;
