//cSpidey.ts
import { consultApi } from "../models/mariaDB/mSpidey.js";
import { Request, Response } from "express";
import {
  patchMovie,
  validateClient,
  validateMovie,
} from "../models/validations/schemas.js";

export class cModels {
  static async cgetMovies(req: Request, res: Response) {
    try {
      const mMovie = await consultApi.getApi();
      res.json({ estado: mMovie.ok, peliculas: mMovie.description });
    } catch (err) {
      res
        .status(500)
        .json({ error: "Error al obtener los datos de las peliculas" });
    }
  }

  static async cpostMovies(req: Request, res: Response) {
    try {
      const result = validateMovie(req.body);

      if (!result.success) {
        return res
          .status(422)
          .json(console.error("Inserte los datos correctos"));
      }

      const mResult = await consultApi.createApi(result.data);
      console.log("Resultado crudo de la DB:", mResult);
      return res.status(201).json(mResult);
    } catch (error) {
      return res.status(500).json({
        error: "Error de servidor!! Responda a la peticion con los datos...",
      });
    }
  }

  static async cpostClient(req: Request, res: Response) {
    try {
      const result = validateClient(req.body);

      if (!result.success) {
        return res
          .status(422)
          .json(console.error("Solo son validos datos tipo string..."));
      }
      const mResult = await consultApi.aggClient(result.data);
      return res.status(201).json({ mResult });
    } catch (error) {
      return res.status(500).json(console.error("Error del servidor..."));
    }
  }

  static async cpostValclient(req: Request, res: Response) {
    try {
      const result = validateClient(req.body);

      if (!result.success) {
        return res.status(422).json({ error: "Datos inválidos" });
      }

      const client = await consultApi.loginClient(result.data.USER);

      if (!client || client.PASSWORD !== result.data.PASSWORD) {
        res.status(401).json({
          success: false,
          message: "Usuario o contraseña incorrectos...",
        });
      }
      const vClient = result.data;
      return res.status(201).json({ success: true, CLIENTE: { vClient } });
    } catch (error) {
      return res.status(500).json(console.error("Error del servidor..."));
    }
  }

  static async cgetCargados(req: Request, res: Response) {
    try {
      const list = await consultApi.consultList();
      res.status(200).json(list);
    } catch (err) {
      return res
        .status(500)
        .json({ err: "Error en la optencion de las peliculas..." });
    }
  }

  static async cpatchMovies(req: Request, res: Response) {
    try {
      const result = patchMovie(req.body);

      if (!result.success) {
        return res.status(422).json(JSON.parse(result.error.message));
      }

      const { id } = req.params;
      const upMovie = await consultApi.updateRegister(id, result.data);

      if (!upMovie) {
        return res.status(404).json({ message: "Movie not found" });
      }

      return res.json(upMovie);
    } catch (err) {
      return res
        .status(500)
        .json({ err: "Error en la optencion de las peliculas..." });
    }
  }

  static async cdeleteMovie(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const ls = await consultApi.deleteList(id);

      if (ls === null) {
        return res.status(404).json({ message: "Movie not found" });
      }

      return res.status(200).json({ message: "Pelicula eliminada..." });
    } catch (err) {
      return res
        .status(500)
        .json({ err: "Error en la optencion de las peliculas..." });
    }
  }
}
