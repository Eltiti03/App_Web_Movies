import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Login_Register.css";
import Button from "../components/Button";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

function Login() {
  const [USER, setUser] = useState("");
  const [PASSWORD, setPass] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(""); // limpiar mensaje previo
    try {
      const res = await axios.post("http://localhost:1234/catalogo/login", {
        USER,
        PASSWORD,
      });

      if (res.data.success) {
        setUser("");
        setPass("");
        setMessage("");
        navigate("/home");
      } else {
        setMessage("Usuario o contraseña incorrectos!!");
        setIsError(true);
        setTimeout(() => setMessage(""), 1700);
      }
    } catch (err: unknown) {
      setMessage("Error de conexión con el servidor...");
      setIsError(true);
      setTimeout(() => setMessage(""), 1700);
      console.error(err instanceof Error ? err.message : err);
    }
  };

  return (
    <div className="container-login">
      <form onSubmit={handleSubmit}>
        <div className="container-login1">
          <div className="container-login2">
            <h1 className="init-login">INICIO SESIÓN</h1>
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
            <Button text="Entrar" type="submit" />
            <p className="label-register">
              ¿No tienes cuenta? <Link to="/Register">Regístrate</Link>
            </p>

            {/* Mensaje animado */}
            <AnimatePresence>
              {message && (
                <motion.p
                  initial={{ opacity: 0, y: 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 0 }}
                  transition={{ duration: 0.2 }}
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
    </div>
  );
}

export default Login;
