//app.ts
import express from "express";
import cors from "cors";
import { router } from "./models/router/rCatalogo.js";

const app = express();
app.use(express.json());
app.disable("x-powered-by");
const PORT = process.env.PORT ?? 1234;

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  })
);

app.use("/catalogo", router);

app.listen(PORT, () => {
  console.log(
    `El server esta ejecutando en el puerto http://localhost:${PORT}`
  );
});
