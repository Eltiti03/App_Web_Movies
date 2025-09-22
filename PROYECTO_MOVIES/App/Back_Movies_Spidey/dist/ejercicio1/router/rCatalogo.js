import { Router } from "express";
import { cModels } from "../controller/cSpidey.js";
export const router = Router();
router.get('/', cModels.cgetMovies);
router.post('/', cModels.cpostMovies);
router.get('/cargados', cModels.cgetCargados);
router.patch('/cargados/:id', cModels.cpatchMovies);
router.delete('/cargados/:id', cModels.cdeleteMovie);
