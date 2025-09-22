import { useState } from "react";
import "../styles/Login_Register.css";
import Button from "../components/Button";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function Register() {
  const [USER, setUser] = useState("");
  const [PASSWORD, setPass] = useState("");
  const [message, setMessage] = useState(""); // mensaje de éxito o error
  const [isError, setIsError] = useState(false); // para diferenciar estilos

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post("http://localhost:1234/catalogo/registro", {
        USER,
        PASSWORD,
      });

      setMessage("Usuario registrado correctamente!!");
      setIsError(false);
      setUser("");
      setPass("");
      console.log(res.data);

      setTimeout(() => setMessage(""), 2000);
    } catch (err: unknown) {
      setMessage("Error al registrar usuario ❌");
      setIsError(true);
      console.error(err instanceof Error ? err.message : err);

      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="container-login1">
        <div className="container-login2">
          <h1 className="init-login">REGÍSTRATE</h1>

          <input
            className="input-user"
            type="text"
            value={USER}
            onChange={(e) => setUser(e.target.value)}
            placeholder="User"
          />
          <input
            className="input-pass"
            type="password"
            value={PASSWORD}
            onChange={(e) => setPass(e.target.value)}
            placeholder="Password"
          />

          <Button text="Registrarse" type="submit" />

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
        </div>
      </div>
    </form>
  );
}

export default Register;
