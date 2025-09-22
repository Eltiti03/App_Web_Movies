//rCatalogo.ts
import { Router } from "express";
import { cModels } from "../../controller/cSpidey.js";

export const router = Router();

router.get("/", cModels.cgetMovies);
router.post("/", cModels.cpostMovies);
router.post("/registro", cModels.cpostClient);
router.post("/login", cModels.cpostValclient);
router.get("/cargados", cModels.cgetCargados);
router.patch("/cargados/:id", cModels.cpatchMovies);
router.delete("/cargados/:id", cModels.cdeleteMovie);
